import { categories } from "../../data/categories";
import type { Question } from "../../types/quiz";
import { ProgressBar } from "../common/ProgressBar";

type QuestionViewProps = {
  question: Question;
  currentIndex: number;
  total: number;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
  onPrevious: () => void;
  onNext: () => void;
};

export const QuestionView = ({
  question,
  currentIndex,
  total,
  selectedOptionId,
  onSelect,
  onPrevious,
  onNext,
}: QuestionViewProps) => {
  const category = categories.find((item) => item.id === question.categoryId);
  const isLast = currentIndex === total - 1;

  return (
    <section className="quiz">
      <header className="quiz__header">
        <div className="quiz__header-row">
          <span className="quiz__step">
            第 {currentIndex + 1} / {total} 题
          </span>
          <span className="quiz__category">{category?.title}</span>
        </div>
        <ProgressBar value={currentIndex + 1} max={total} />
      </header>

      <article className="question-card">
        <h2 className="question-card__title">{question.prompt}</h2>
        <div className="question-card__options" role="list" aria-label={question.prompt}>
          {question.options.map((option) => {
            const selected = option.id === selectedOptionId;
            return (
              <button
                key={option.id}
                type="button"
                className={`option-card${selected ? " option-card--selected" : ""}`}
                onClick={() => onSelect(option.id)}
                aria-pressed={selected}
              >
                <span className="option-card__badge">{option.id.split("-")[1].toUpperCase()}</span>
                <span className="option-card__label">{option.label}</span>
              </button>
            );
          })}
        </div>
      </article>

      <footer className="quiz__actions">
        <button
          type="button"
          className="button button--secondary"
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          上一题
        </button>
        <button
          type="button"
          className="button button--primary"
          onClick={onNext}
          disabled={!selectedOptionId}
        >
          {isLast ? "查看结果" : "下一题"}
        </button>
      </footer>
    </section>
  );
};
