import fs from "node:fs";
import path from "node:path";

import { loadCurriculumBundle } from "../src/lib/curriculum/load";

const outputPath = path.join(
  process.cwd(),
  "data",
  "curriculum",
  ".generated",
  "curriculum.snapshot.json",
);

const run = () => {
  const bundle = loadCurriculumBundle();

  const snapshot = {
    exportedAt: new Date().toISOString(),
    language: bundle.manifest.language,
    locale: bundle.manifest.locale,
    levels: bundle.levels.map((level) => ({
      id: level.manifest.id,
      order: level.manifest.order,
      status: level.manifest.status,
      name: level.metadata.name,
      focus: level.metadata.focus,
      targetWords: level.metadata.targetWords,
      targetPhrases: level.metadata.targetPhrases,
      checkpointPassScore: level.metadata.checkpointPassScore,
      wordCount: level.words.length,
      phraseCount: level.phrases.length,
      words: level.words,
      phrases: level.phrases,
    })),
  };

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(snapshot, null, 2));

  console.log(`Curriculum snapshot written to ${outputPath}`);
  console.log(
    "Note: this snapshot can be imported into DB upsert pipelines in the next implementation step.",
  );
};

run();
