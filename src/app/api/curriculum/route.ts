import { NextResponse } from "next/server";

import { loadCurriculumBundle } from "@/lib/curriculum/load";

export const GET = () => {
  const bundle = loadCurriculumBundle();

  return NextResponse.json({
    version: bundle.manifest.version,
    language: bundle.manifest.language,
    locale: bundle.manifest.locale,
    levels: bundle.levels.map((level) => ({
      id: level.manifest.id,
      order: level.manifest.order,
      status: level.manifest.status,
      name: level.metadata.name,
      focus: level.metadata.focus,
      lessons: level.metadata.lessons,
      targetWords: level.metadata.targetWords,
      targetPhrases: level.metadata.targetPhrases,
      currentWords: level.words.length,
      currentPhrases: level.phrases.length,
    })),
  });
};
