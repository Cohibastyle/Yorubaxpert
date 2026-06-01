import { loadCurriculumBundle } from "../src/lib/curriculum/load";

type ValidationIssue = {
  levelId: string;
  message: string;
};

const ensureUnique = (
  entries: string[],
  levelId: string,
  label: string,
  issues: ValidationIssue[],
) => {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const entry of entries) {
    if (seen.has(entry)) {
      duplicates.add(entry);
    }
    seen.add(entry);
  }

  if (duplicates.size > 0) {
    issues.push({
      levelId,
      message: `${label} has duplicate IDs: ${Array.from(duplicates).join(", ")}`,
    });
  }
};

const validate = () => {
  const issues: ValidationIssue[] = [];
  const bundle = loadCurriculumBundle();

  for (const level of bundle.levels) {
    const levelId = level.manifest.id;
    const { targetWords, targetPhrases } = level.metadata;

    ensureUnique(
      level.words.map((word) => word.id),
      levelId,
      "Words",
      issues,
    );

    ensureUnique(
      level.phrases.map((phrase) => phrase.id),
      levelId,
      "Phrases",
      issues,
    );

    ensureUnique(
      level.words.map((word) => String(word.frequencyRank)),
      levelId,
      "Word frequency ranks",
      issues,
    );

    ensureUnique(
      level.phrases.map((phrase) => String(phrase.frequencyRank)),
      levelId,
      "Phrase frequency ranks",
      issues,
    );

    if (level.manifest.status !== level.metadata.status) {
      issues.push({
        levelId,
        message: `Status mismatch between manifest (${level.manifest.status}) and level file (${level.metadata.status}).`,
      });
    }

    if (level.manifest.status === "published") {
      if (level.words.length !== targetWords) {
        issues.push({
          levelId,
          message: `Published level requires ${targetWords} words, found ${level.words.length}.`,
        });
      }

      if (level.phrases.length !== targetPhrases) {
        issues.push({
          levelId,
          message: `Published level requires ${targetPhrases} phrases, found ${level.phrases.length}.`,
        });
      }
    }

    const invalidWordAudio = level.words.filter((word) => !word.audioKey.trim());
    const invalidPhraseAudio = level.phrases.filter(
      (phrase) => !phrase.audioKey.trim(),
    );

    if (invalidWordAudio.length > 0) {
      issues.push({
        levelId,
        message: `Words missing audioKey: ${invalidWordAudio
          .map((item) => item.id)
          .join(", ")}`,
      });
    }

    if (invalidPhraseAudio.length > 0) {
      issues.push({
        levelId,
        message: `Phrases missing audioKey: ${invalidPhraseAudio
          .map((item) => item.id)
          .join(", ")}`,
      });
    }
  }

  if (issues.length > 0) {
    console.error("Curriculum validation failed.\n");

    issues.forEach((issue) => {
      console.error(`- [${issue.levelId}] ${issue.message}`);
    });

    process.exitCode = 1;
    return;
  }

  console.log(
    `Curriculum validation passed for ${bundle.levels.length} level(s).`,
  );
};

validate();
