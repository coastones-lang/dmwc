import type { QuizSnapshot } from "../types/quiz";

const storageKey = "mingdynasty-quiz";

export const loadSnapshot = (): QuizSnapshot | null => {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as QuizSnapshot;
  } catch {
    return null;
  }
};

export const saveSnapshot = (snapshot: QuizSnapshot) => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(storageKey, JSON.stringify(snapshot));
};

export const clearSnapshot = () => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(storageKey);
};
