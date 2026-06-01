import Link from "next/link";

import { loadCurriculumBundle } from "@/lib/curriculum/load";

const statusStyle: Record<string, string> = {
  published: "bg-emerald-100 text-emerald-800",
  draft: "bg-amber-100 text-amber-800",
  archived: "bg-zinc-200 text-zinc-700",
};

export default function Home() {
  const curriculum = loadCurriculumBundle();

  const publishedCount = curriculum.levels.filter(
    (level) => level.manifest.status === "published",
  ).length;

  const totalWords = curriculum.levels.reduce(
    (total, level) => total + level.words.length,
    0,
  );

  const totalPhrases = curriculum.levels.reduce(
    (total, level) => total + level.phrases.length,
    0,
  );

  return (
    <div className="flex flex-1 flex-col px-6 py-8 lg:px-14 lg:py-10">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8">
        <section className="yx-panel rounded-4xl bg-[#0f1c2d] px-6 py-8 text-[#f4efe4] lg:px-10 lg:py-12">
          <p className="mb-4 inline-flex items-center rounded-full bg-white/12 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]">
            YorubaXpert Beta
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Survival Yoruba, built as auditable learning levels.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#f8f4eb]/82 lg:text-lg">
            Words and phrases live in versioned curriculum files so linguists,
            teachers, and engineers can review every change before it reaches
            learners.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <article className="yx-chip rounded-2xl px-4 py-3 text-[#1b2430]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#66758c]">
                Published Levels
              </p>
              <p className="mt-2 text-2xl font-semibold">{publishedCount}</p>
            </article>
            <article className="yx-chip rounded-2xl px-4 py-3 text-[#1b2430]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#66758c]">
                Total Levels
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {curriculum.levels.length}
              </p>
            </article>
            <article className="yx-chip rounded-2xl px-4 py-3 text-[#1b2430]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#66758c]">
                Words Authored
              </p>
              <p className="mt-2 text-2xl font-semibold">{totalWords}</p>
            </article>
            <article className="yx-chip rounded-2xl px-4 py-3 text-[#1b2430]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#66758c]">
                Phrases Authored
              </p>
              <p className="mt-2 text-2xl font-semibold">{totalPhrases}</p>
            </article>
          </div>
        </section>

        <section className="yx-panel rounded-4xl bg-white/86 px-6 py-7 lg:px-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#1b2430] lg:text-2xl">
              Curriculum Levels
            </h2>
            <p className="font-mono text-xs text-[#66758c]">
              data/curriculum/*
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {curriculum.levels.map((level) => {
              const wordsReady =
                level.words.length >= level.metadata.targetWords ? "ready" : "draft";
              const phrasesReady =
                level.phrases.length >= level.metadata.targetPhrases
                  ? "ready"
                  : "draft";

              return (
                <article
                  key={level.manifest.id}
                  className="rounded-2xl border border-[#1b2430]/12 bg-[#fdfaf3] p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-[#1b2430]">
                      {level.metadata.name}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${statusStyle[level.manifest.status]}`}
                    >
                      {level.manifest.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#506077]">{level.metadata.focus}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-xs text-[#44536a]">
                    <p>
                      Words: {level.words.length}/{level.metadata.targetWords}
                    </p>
                    <p className="text-right uppercase">{wordsReady}</p>
                    <p>
                      Phrases: {level.phrases.length}/{level.metadata.targetPhrases}
                    </p>
                    <p className="text-right uppercase">{phrasesReady}</p>
                  </div>

                  <ul className="mt-3 flex flex-wrap gap-2">
                    {level.metadata.lessons.map((lesson) => (
                      <li
                        key={lesson.id}
                        className="rounded-full bg-[#1b2430]/8 px-2.5 py-1 text-xs font-medium text-[#1b2430]"
                      >
                        {lesson.type}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <Link
                      href={`/lesson/${level.manifest.id}`}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-[#1f7a8c] px-3 py-2 text-sm font-semibold text-white hover:bg-[#186575]"
                    >
                      Start Lesson
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
