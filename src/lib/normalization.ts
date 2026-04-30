import { dimensionKeys, type DimensionBounds, type DimensionScores, type Question } from "../types/quiz";
import { initialDimensionScores } from "./constants";

export const calculateDimensionBounds = (questions: Question[]): DimensionBounds => {
  return questions.reduce<DimensionBounds>(
    (bounds, question) => {
      for (const key of dimensionKeys) {
        let max = 0;
        let min = 0;
        for (const option of question.options) {
          const value = option.deltas[key] ?? 0;
          if (value > max) {
            max = value;
          }
          if (value < min) {
            min = value;
          }
        }
        bounds[key].max += max;
        bounds[key].min += min;
      }
      return bounds;
    },
    {
      strategy: { min: 0, max: 0 },
      temper: { min: 0, max: 0 },
      publicPrivate: { min: 0, max: 0 },
      advanceRetreat: { min: 0, max: 0 },
      emotionReason: { min: 0, max: 0 },
    },
  );
};

export const normalizeScores = (
  rawScores: DimensionScores,
  bounds: DimensionBounds,
): DimensionScores => {
  const normalized = { ...initialDimensionScores };
  for (const key of dimensionKeys) {
    const { min, max } = bounds[key];
    normalized[key] = ((rawScores[key] - min) / (max - min)) * 9 + 1;
  }
  return normalized;
};
