import { characters } from "../data/characters";
import { questions } from "../data/quiz";
import { dimensionKeys, type Answers, type CharacterId, type CharacterProfile, type DimensionScores, type Question, type QuizResult } from "../types/quiz";
import { bonusReductionPerHit, characterOrder, initialDimensionScores, maxBonusReduction } from "./constants";
import { calculateDimensionBounds, normalizeScores } from "./normalization";

export const calculateRawScores = (
  answers: Answers,
  allQuestions: Question[],
): DimensionScores => {
  const totals = { ...initialDimensionScores };
  for (const question of allQuestions) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) {
      continue;
    }
    const option = question.options.find((item) => item.id === selectedOptionId);
    if (!option) {
      continue;
    }
    for (const key of dimensionKeys) {
      totals[key] += option.deltas[key] ?? 0;
    }
  }
  return totals;
};

export const calculateDistances = (
  normalizedScores: DimensionScores,
  profiles: CharacterProfile[],
): Record<CharacterId, number> => {
  const distances = {} as Record<CharacterId, number>;
  for (const profile of profiles) {
    const sum = dimensionKeys.reduce((total, key) => {
      return total + (normalizedScores[key] - profile.coordinates[key]) ** 2;
    }, 0);
    distances[profile.id] = Math.sqrt(sum);
  }
  return distances;
};

export const applyCharacterBonuses = (
  distances: Record<CharacterId, number>,
  answers: Answers,
  allQuestions: Question[],
): {
  adjustedDistances: Record<CharacterId, number>;
  appliedBonuses: Record<CharacterId, number>;
} => {
  const adjustedDistances = { ...distances };
  const appliedBonuses = Object.fromEntries(
    characterOrder.map((characterId) => [characterId, 0]),
  ) as Record<CharacterId, number>;

  for (const question of allQuestions) {
    const selectedOption = question.options.find(
      (option) => option.id === answers[question.id],
    );
    if (!selectedOption?.bonusCharacterIds) {
      continue;
    }
    for (const characterId of selectedOption.bonusCharacterIds) {
      const current = appliedBonuses[characterId];
      if (current >= maxBonusReduction) {
        continue;
      }
      const nextValue = Math.min(
        current + bonusReductionPerHit,
        maxBonusReduction,
      );
      const delta = nextValue - current;
      adjustedDistances[characterId] -= delta;
      appliedBonuses[characterId] = nextValue;
    }
  }

  return { adjustedDistances, appliedBonuses };
};

export const pickFinalCharacter = (
  adjustedDistances: Record<CharacterId, number>,
  orderedIds: CharacterId[],
): CharacterId => {
  return orderedIds.reduce((winner, currentId) => {
    if (adjustedDistances[currentId] < adjustedDistances[winner]) {
      return currentId;
    }
    return winner;
  }, orderedIds[0]);
};

export const resolveQuizResult = (answers: Answers): QuizResult => {
  const rawScores = calculateRawScores(answers, questions);
  const bounds = calculateDimensionBounds(questions);
  const normalizedScores = normalizeScores(rawScores, bounds);
  const distances = calculateDistances(normalizedScores, characters);
  const { adjustedDistances, appliedBonuses } = applyCharacterBonuses(
    distances,
    answers,
    questions,
  );
  const characterId = pickFinalCharacter(adjustedDistances, characterOrder);

  return {
    characterId,
    normalizedScores,
    distances: adjustedDistances,
    appliedBonuses,
  };
};
