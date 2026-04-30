import { questions } from "../data/quiz";
import { calculateDimensionBounds, normalizeScores } from "../lib/normalization";

describe("normalization", () => {
  it("calculates bounds from question data", () => {
    const bounds = calculateDimensionBounds(questions);

    expect(bounds.strategy).toEqual({ min: -30, max: 48 });
    expect(bounds.temper).toEqual({ min: -39, max: 48 });
    expect(bounds.publicPrivate).toEqual({ min: -39, max: 34 });
    expect(bounds.advanceRetreat).toEqual({ min: -22, max: 41 });
    expect(bounds.emotionReason).toEqual({ min: -37, max: 49 });
  });

  it("normalizes values into the 1-10 range", () => {
    const bounds = calculateDimensionBounds(questions);
    const normalized = normalizeScores(
      {
        strategy: bounds.strategy.min,
        temper: bounds.temper.max,
        publicPrivate: 0,
        advanceRetreat: 0,
        emotionReason: 0,
      },
      bounds,
    );

    expect(normalized.strategy).toBe(1);
    expect(normalized.temper).toBe(10);
    expect(normalized.publicPrivate).toBeGreaterThanOrEqual(1);
    expect(normalized.publicPrivate).toBeLessThanOrEqual(10);
    expect(normalized.advanceRetreat).toBeGreaterThanOrEqual(1);
    expect(normalized.advanceRetreat).toBeLessThanOrEqual(10);
    expect(normalized.emotionReason).toBeGreaterThanOrEqual(1);
    expect(normalized.emotionReason).toBeLessThanOrEqual(10);
  });
});
