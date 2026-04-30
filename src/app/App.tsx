import { useEffect, useMemo, useState } from "react";
import "../lib/validate";
import { AppShell } from "../components/layout/AppShell";
import { IntroScreen } from "../components/quiz/IntroScreen";
import { QuestionView } from "../components/quiz/QuestionView";
import { ResultScreen } from "../components/result/ResultScreen";
import { questions } from "../data/quiz";
import { resolveQuizResult } from "../lib/scoring";
import { clearSnapshot, loadSnapshot, saveSnapshot } from "../lib/storage";
import type { Answers, QuizPhase, QuizResult } from "../types/quiz";

export const App = () => {
  const [phase, setPhase] = useState<QuizPhase>(() => loadSnapshot()?.phase ?? "intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(() => {
    const snapshot = loadSnapshot();
    return Math.min(snapshot?.currentQuestionIndex ?? 0, questions.length - 1);
  });
  const [answers, setAnswers] = useState<Answers>(() => loadSnapshot()?.answers ?? {});

  const result = useMemo<QuizResult | null>(() => {
    if (phase !== "result" || Object.keys(answers).length !== questions.length) {
      return null;
    }
    return resolveQuizResult(answers);
  }, [answers, phase]);

  useEffect(() => {
    if (phase === "result") {
      clearSnapshot();
      return;
    }
    saveSnapshot({ phase, currentQuestionIndex, answers });
  }, [answers, currentQuestionIndex, phase]);

  const currentQuestion = questions[currentQuestionIndex] ?? questions[0];

  const handleStart = () => {
    setPhase("quiz");
    setCurrentQuestionIndex(0);
  };

  const handleSelect = (optionId: string) => {
    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: optionId,
    }));
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex((current) => Math.max(0, current - 1));
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      return;
    }
    if (currentQuestionIndex === questions.length - 1) {
      setPhase("result");
      return;
    }
    setCurrentQuestionIndex((current) => current + 1);
  };

  const handleRestart = () => {
    clearSnapshot();
    setPhase("intro");
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  return (
    <AppShell>
      {phase === "intro" && <IntroScreen onStart={handleStart} />}
      {phase === "quiz" && (
        <QuestionView
          question={currentQuestion}
          currentIndex={currentQuestionIndex}
          total={questions.length}
          selectedOptionId={answers[currentQuestion.id]}
          onSelect={handleSelect}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
      {phase === "result" && result && (
        <ResultScreen result={result} onRestart={handleRestart} />
      )}
    </AppShell>
  );
};
