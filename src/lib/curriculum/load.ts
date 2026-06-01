import fs from "node:fs";
import path from "node:path";

import { parse as parseCsv } from "csv-parse/sync";
import { parse as parseYaml } from "yaml";

import {
  curriculumManifestSchema,
  levelMetadataSchema,
  phraseCsvHeaders,
  phraseRowSchema,
  wordCsvHeaders,
  wordRowSchema,
  type CurriculumManifest,
  type LevelMetadata,
  type ManifestLevel,
  type PhraseRow,
  type WordRow,
} from "./contract";

const curriculumRoot = path.join(process.cwd(), "data", "curriculum");

const readTextFile = (filePath: string): string =>
  fs.readFileSync(path.join(curriculumRoot, filePath), "utf8");

const parseCsvRows = <T extends Record<string, string>>(
  filePath: string,
): T[] => {
  const raw = readTextFile(filePath);
  return parseCsv(raw, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as T[];
};

const assertExactHeaders = (
  filePath: string,
  expectedHeaders: readonly string[],
): void => {
  const firstLine = readTextFile(filePath).split("\n", 1)[0]?.trim() ?? "";
  const headers = firstLine.split(",").map((entry) => entry.trim());

  if (headers.length !== expectedHeaders.length) {
    throw new Error(
      `Header mismatch in ${filePath}: expected ${expectedHeaders.length} columns, got ${headers.length}.`,
    );
  }

  expectedHeaders.forEach((header, index) => {
    if (headers[index] !== header) {
      throw new Error(
        `Header mismatch in ${filePath}: expected column ${index + 1} to be ${header}, got ${headers[index]}.`,
      );
    }
  });
};

export const loadManifest = (): CurriculumManifest => {
  const parsed = parseYaml(readTextFile("index.yaml"));
  return curriculumManifestSchema.parse(parsed);
};

export const loadLevelMetadata = (level: ManifestLevel): LevelMetadata => {
  const parsed = parseYaml(readTextFile(level.levelFile));
  return levelMetadataSchema.parse(parsed);
};

export const loadLevelWords = (level: ManifestLevel): WordRow[] => {
  assertExactHeaders(level.wordsFile, wordCsvHeaders);

  return parseCsvRows<Record<(typeof wordCsvHeaders)[number], string>>(
    level.wordsFile,
  ).map((row) => wordRowSchema.parse(row));
};

export const loadLevelPhrases = (level: ManifestLevel): PhraseRow[] => {
  assertExactHeaders(level.phrasesFile, phraseCsvHeaders);

  return parseCsvRows<Record<(typeof phraseCsvHeaders)[number], string>>(
    level.phrasesFile,
  ).map((row) => phraseRowSchema.parse(row));
};

export const loadCurriculumBundle = () => {
  const manifest = loadManifest();

  const levels = manifest.levels.map((level) => {
    const metadata = loadLevelMetadata(level);
    const words = loadLevelWords(level);
    const phrases = loadLevelPhrases(level);

    return {
      manifest: level,
      metadata,
      words,
      phrases,
    };
  });

  return {
    manifest,
    levels,
  };
};
