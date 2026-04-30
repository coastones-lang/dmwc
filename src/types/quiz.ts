export const dimensionKeys = [
  "strategy",
  "temper",
  "publicPrivate",
  "advanceRetreat",
  "emotionReason",
] as const;

export type DimensionKey = (typeof dimensionKeys)[number];
export type CharacterId =
  | "jiajing-emperor"
  | "yan-song"
  | "yan-shifan"
  | "xu-jie"
  | "gao-gong"
  | "zhang-juzheng"
  | "zhao-zhenji"
  | "hai-rui"
  | "hu-zongxian"
  | "lu-fang"
  | "yang-jinshui"
  | "chen-hong"
  | "zheng-bichang"
  | "he-maocai"
  | "wang-yongji"
  | "yu-wang"
  | "li-fei"
  | "qi-dazhu"
  | "yun-niang"
  | "shen-yishi";

export type DimensionScores = Record<DimensionKey, number>;
export type DimensionDelta = Partial<Record<DimensionKey, number>>;
export type Answers = Record<string, string>;

export type Option = {
  id: string;
  label: string;
  deltas: DimensionDelta;
  bonusCharacterIds?: CharacterId[];
};

export type Question = {
  id: string;
  categoryId: string;
  order: number;
  prompt: string;
  options: Option[];
};

export type Category = {
  id: string;
  title: string;
  count: number;
};

export type CharacterProfile = {
  id: CharacterId;
  name: string;
  coordinates: DimensionScores;
  tagline: string;
  description: string;
  quote: string;
};

export type DimensionBounds = Record<DimensionKey, { min: number; max: number }>;

export type QuizResult = {
  characterId: CharacterId;
  normalizedScores: DimensionScores;
  distances: Record<CharacterId, number>;
  appliedBonuses: Record<CharacterId, number>;
};

export type QuizPhase = "intro" | "quiz" | "result";

export type QuizSnapshot = {
  phase: QuizPhase;
  currentQuestionIndex: number;
  answers: Answers;
};
