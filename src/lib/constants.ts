import { characters } from "../data/characters";
import { questions } from "../data/quiz";
import type { DimensionScores } from "../types/quiz";

export const totalQuestions = questions.length;
export const maxBonusReduction = 4.5;
export const bonusReductionPerHit = 1.5;

export const initialDimensionScores: DimensionScores = {
  strategy: 0,
  temper: 0,
  publicPrivate: 0,
  advanceRetreat: 0,
  emotionReason: 0,
};

export const dimensionMeta = [
  { key: "strategy", label: "权谋指数" },
  { key: "temper", label: "刚柔指数" },
  { key: "publicPrivate", label: "公私指数" },
  { key: "advanceRetreat", label: "进退指数" },
  { key: "emotionReason", label: "情理指数" },
] as const;

export const characterOrder = characters.map((character) => character.id);
