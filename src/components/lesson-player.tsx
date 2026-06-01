"use client";

import { useMemo, useState } from "react";

import type { LessonQuestion } from "@/lib/lesson/build-lesson";

type LessonPlayerProps = {
  levelLabel: string;
  questions: LessonQuestion[];
};

const INITIAL_HEARTS = 5;
const XP_PER_CORRECT = 10;

export default function LessonPlayer({
  levelLabel,
  questions,
}: LessonPlayerProps) {
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(INITIAL_HEARTS);
  const [xp, setXp] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[index];
  const progress = useMemo(() => {
    if (questions.length === 0) {
      return 0;
    }

    return Math.round((index / questions.length) * 100);
  }, [index, questions.length]);

  const normalize = (value: string) => value.trim().toLowerCase();

  const handleResult = (isCorrect: boolean) => {
    if (isCorrect) {
      setFeedback("correct");
      setXp((value) => value + XP_PER_CORRECT);
      return;
    }

    setFeedback("wrong");
    setHearts((value) => Math.max(0, value - 1));
  };

  const checkChoice = (choice: string) => {
    if (!current || completed || hearts === 0) {
      return;
    }

    handleResult(normalize(choice) === normalize(current.answer));
  };

  const submitTyping = () => {
    if (!current || completed || hearts === 0) {
      return;
    }

    handleResult(normalize(input) === normalize(current.answer));
  };

  const next = () => {
    if (!current || completed || hearts === 0) {
      return;
    }

    setFeedback(null);
    setInput("");

    if (index >= questions.length - 1) {
      setCompleted(true);
      return;
    }

    setIndex((value) => value + 1);
  };

  const blocked = hearts === 0;

  if (questions.length === 0) {
    return (
      <section className="yx-panel rounded-3xl bg-white/90 p-6">
        <h2 className="text-xl font-semibold text-[#1b2430]">No lesson yet</h2>
        <p className="mt-2 text-sm text-[#506077]">
          This level needs words and phrases before a lesson can run.
        </p>
      </section>
    );
  }

  return (
    <section className="yx-panel rounded-3xl bg-white/92 p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#66758c]">Lesson</p>
          <h1 className="text-2xl font-semibold text-[#1b2430]">{levelLabel}</h1>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-700">
            Hearts: {hearts}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
            XP: {xp}
          </span>
        </div>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#d8e2ef]">
        <div
          className="h-full bg-[#1f7a8c] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {completed ? (
        <article className="rounded-2xl border border-[#1b2430]/12 bg-[#f5fbf7] p-5">
          <h2 className="text-xl font-semibold text-[#1b2430]">Lesson complete</h2>
          <p className="mt-2 text-[#44536a]">
            Great work. You earned {xp} XP and finished {questions.length} prompts.
          </p>
        </article>
      ) : blocked ? (
        <article className="rounded-2xl border border-[#1b2430]/12 bg-[#fff3f1] p-5">
          <h2 className="text-xl font-semibold text-[#1b2430]">Out of hearts</h2>
          <p className="mt-2 text-[#44536a]">
            You are out of hearts for this run. Restart the lesson from the level page.
          </p>
        </article>
      ) : (
        <article className="rounded-2xl border border-[#1b2430]/12 bg-[#fdfaf3] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-[#66758c]">
            {current.mode.replace("-", " ")} • Question {index + 1}/{questions.length}
          </p>
          <h2 className="mt-3 text-xl font-semibold text-[#1b2430]">{current.prompt}</h2>
          {current.helper ? (
            <p className="mt-2 text-sm text-[#506077]">{current.helper}</p>
          ) : null}

          {current.mode === "typing" ? (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className="w-full rounded-xl border border-[#1b2430]/20 bg-white px-3 py-2"
                placeholder="Type your answer"
              />
              <button
                onClick={submitTyping}
                className="rounded-xl bg-[#1f7a8c] px-4 py-2 font-medium text-white"
              >
                Check
              </button>
            </div>
          ) : (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {current.options?.map((option) => (
                <button
                  key={option}
                  onClick={() => checkChoice(option)}
                  className="rounded-xl border border-[#1b2430]/15 bg-white px-3 py-2 text-left text-sm hover:bg-[#eef5ff]"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {feedback ? (
            <div className="mt-4 flex items-center justify-between gap-3">
              <p
                className={`text-sm font-medium ${
                  feedback === "correct" ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {feedback === "correct"
                  ? "Correct"
                  : `Not quite. Correct answer: ${current.answer}`}
              </p>
              <button
                onClick={next}
                className="rounded-xl bg-[#1b2430] px-4 py-2 text-sm font-medium text-white"
              >
                Continue
              </button>
            </div>
          ) : null}
        </article>
      )}
    </section>
  );
}
