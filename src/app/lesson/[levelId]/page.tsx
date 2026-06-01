import Link from "next/link";
import { notFound } from "next/navigation";

import LessonPlayer from "@/components/lesson-player";
import { loadCurriculumBundle } from "@/lib/curriculum/load";
import { buildLevelLesson } from "@/lib/lesson/build-lesson";

type LessonPageProps = {
  params: Promise<{ levelId: string }>;
};

export default async function LessonPage({ params }: LessonPageProps) {
  const { levelId } = await params;
  const curriculum = loadCurriculumBundle();

  const level = curriculum.levels.find((entry) => entry.manifest.id === levelId);

  if (!level) {
    notFound();
  }

  const questions = buildLevelLesson(level.words, level.phrases);

  return (
    <div className="flex flex-1 flex-col px-6 py-8 lg:px-14 lg:py-10">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-full border border-[#1b2430]/16 bg-white/85 px-4 py-2 text-sm font-medium text-[#1b2430]"
          >
            Back to levels
          </Link>
          <p className="font-mono text-xs text-[#66758c]">{level.manifest.id}</p>
        </div>

        <LessonPlayer levelLabel={level.metadata.name} questions={questions} />
      </main>
    </div>
  );
}
