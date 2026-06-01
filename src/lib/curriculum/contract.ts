import { z } from "zod";

export const levelStatusSchema = z.enum(["draft", "published", "archived"]);

export const manifestLevelSchema = z.object({
  id: z.string().regex(/^level-\d{2}$/),
  order: z.number().int().positive(),
  status: levelStatusSchema,
  levelFile: z.string(),
  wordsFile: z.string(),
  phrasesFile: z.string(),
});

export const curriculumManifestSchema = z.object({
  version: z.number().int().positive(),
  language: z.object({
    code: z.string().min(2),
    name: z.string().min(1),
  }),
  locale: z.string().min(2),
  defaultTimezone: z.string().min(2),
  levels: z.array(manifestLevelSchema).min(1),
});

export const lessonTypeSchema = z.enum([
  "introduce",
  "practice",
  "checkpoint",
  "review",
]);

export const levelMetadataSchema = z.object({
  id: z.string().regex(/^level-\d{2}$/),
  name: z.string().min(1),
  status: levelStatusSchema,
  focus: z.string().min(1),
  targetWords: z.number().int().nonnegative(),
  targetPhrases: z.number().int().nonnegative(),
  checkpointPassScore: z.number().min(0).max(1),
  lessons: z
    .array(
      z.object({
        id: z.string().min(1),
        type: lessonTypeSchema,
      }),
    )
    .min(1),
});

export const wordCsvHeaders = [
  "id",
  "yoruba",
  "english",
  "pronunciation",
  "ipa",
  "partOfSpeech",
  "survivalTag",
  "frequencyRank",
  "audioKey",
  "source",
  "lastReviewed",
  "notes",
] as const;

export const phraseCsvHeaders = [
  "id",
  "yoruba",
  "english",
  "pronunciation",
  "ipa",
  "context",
  "survivalTag",
  "frequencyRank",
  "audioKey",
  "source",
  "lastReviewed",
  "notes",
] as const;

export const wordRowSchema = z.object({
  id: z.string().regex(/^l\d{2}-w\d{3}$/),
  yoruba: z.string().min(1),
  english: z.string().min(1),
  pronunciation: z.string().min(1),
  ipa: z.string(),
  partOfSpeech: z.string().min(1),
  survivalTag: z.string().min(1),
  frequencyRank: z.coerce.number().int().positive(),
  audioKey: z.string().min(1),
  source: z.string().min(1),
  lastReviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string(),
});

export const phraseRowSchema = z.object({
  id: z.string().regex(/^l\d{2}-p\d{3}$/),
  yoruba: z.string().min(1),
  english: z.string().min(1),
  pronunciation: z.string().min(1),
  ipa: z.string(),
  context: z.string().min(1),
  survivalTag: z.string().min(1),
  frequencyRank: z.coerce.number().int().positive(),
  audioKey: z.string().min(1),
  source: z.string().min(1),
  lastReviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string(),
});

export type CurriculumManifest = z.infer<typeof curriculumManifestSchema>;
export type ManifestLevel = z.infer<typeof manifestLevelSchema>;
export type LevelMetadata = z.infer<typeof levelMetadataSchema>;
export type WordRow = z.infer<typeof wordRowSchema>;
export type PhraseRow = z.infer<typeof phraseRowSchema>;
