import type { PhraseRow, WordRow } from "@/lib/curriculum/contract";

export type LessonQuestion = {
  id: string;
  mode: "multiple-choice" | "matching" | "typing" | "listening";
  prompt: string;
  answer: string;
  options?: string[];
  helper?: string;
};

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
};

const pickDistractors = (
  pool: string[],
  answer: string,
  size: number,
): string[] => {
  const candidates = shuffle(pool.filter((item) => item !== answer));
  return candidates.slice(0, size);
};

export const buildLevelLesson = (
  words: WordRow[],
  phrases: PhraseRow[],
): LessonQuestion[] => {
  const wordSet = words.slice(0, 12);
  const phraseSet = phrases.slice(0, 8);

  const englishPool = [
    ...words.map((word) => word.english),
    ...phrases.map((phrase) => phrase.english),
  ];

  const mcqQuestions: LessonQuestion[] = wordSet.slice(0, 4).map((word) => {
    const options = shuffle([
      word.english,
      ...pickDistractors(englishPool, word.english, 3),
    ]);

    return {
      id: `${word.id}-mcq`,
      mode: "multiple-choice",
      prompt: `Pick the English meaning of ${word.yoruba}`,
      answer: word.english,
      options,
      helper: `Pronunciation: ${word.pronunciation}`,
    };
  });

  const matchingQuestions: LessonQuestion[] = wordSet.slice(4, 8).map((word) => {
    const options = shuffle([
      word.yoruba,
      ...pickDistractors(
        wordSet.map((item) => item.yoruba),
        word.yoruba,
        3,
      ),
    ]);

    return {
      id: `${word.id}-match`,
      mode: "matching",
      prompt: `Match this English word: ${word.english}`,
      answer: word.yoruba,
      options,
      helper: "Choose the correct Yoruba word.",
    };
  });

  const typingQuestions: LessonQuestion[] = phraseSet.slice(0, 3).map((phrase) => ({
    id: `${phrase.id}-typing`,
    mode: "typing",
    prompt: `Type the English meaning for ${phrase.yoruba}`,
    answer: phrase.english,
    helper: `Hint: ${phrase.context}`,
  }));

  const listeningQuestions: LessonQuestion[] = phraseSet.slice(3, 6).map((phrase) => {
    const options = shuffle([
      phrase.english,
      ...pickDistractors(englishPool, phrase.english, 3),
    ]);

    return {
      id: `${phrase.id}-listening`,
      mode: "listening",
      prompt: `Listening prompt: ${phrase.pronunciation}`,
      answer: phrase.english,
      options,
      helper: `Pretend audio key: ${phrase.audioKey}`,
    };
  });

  return [...mcqQuestions, ...matchingQuestions, ...typingQuestions, ...listeningQuestions];
};
