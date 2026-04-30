import { characters } from "../../data/characters";
import type { QuizResult } from "../../types/quiz";
import { DimensionChart } from "./DimensionChart";

type ResultScreenProps = {
  result: QuizResult;
  onRestart: () => void;
};

export const ResultScreen = ({ result, onRestart }: ResultScreenProps) => {
  const profile = characters.find((character) => character.id === result.characterId);

  if (!profile) {
    return null;
  }

  return (
    <section className="result">
      <div className="section-heading">
        <p className="eyebrow">测评结果</p>
        <h1 className="result__title">你最像：{profile.name}</h1>
      </div>
      <p className="result__tagline">{profile.tagline}</p>
      <article className="result__content">
        <p>{profile.description}</p>
        <blockquote>{profile.quote}</blockquote>
      </article>
      <DimensionChart scores={result.normalizedScores} />
      <button className="button button--primary result__button" onClick={onRestart}>
        重新测试
      </button>
    </section>
  );
};
