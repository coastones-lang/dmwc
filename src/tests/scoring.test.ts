import { characters } from "../data/characters";
import { questions } from "../data/quiz";
import {
  applyCharacterBonuses,
  calculateDistances,
  calculateRawScores,
  pickFinalCharacter,
  resolveQuizResult,
} from "../lib/scoring";

describe("scoring", () => {
  it("accumulates raw dimension scores from answers", () => {
    const answers = {
      q1: "q1-b",
      q2: "q2-b",
      q3: "q3-c",
    };

    expect(calculateRawScores(answers, questions)).toMatchObject({
      strategy: 0,
      temper: -2,
      publicPrivate: -3,
      advanceRetreat: 2,
      emotionReason: -1,
    });
  });

  it("caps direct character bonus at 4.5", () => {
    const distances = Object.fromEntries(
      characters.map((character) => [character.id, 10]),
    ) as Record<(typeof characters)[number]["id"], number>;

    const answers = {
      q3: "q3-d",
      q15: "q15-c",
      q21: "q21-d",
      q22: "q22-a",
      q23: "q23-c",
      q24: "q24-d",
      q25: "q25-c",
    };

    const result = applyCharacterBonuses(distances, answers, questions);
    expect(result.appliedBonuses["shen-yishi"]).toBe(4.5);
    expect(result.adjustedDistances["shen-yishi"]).toBe(5.5);
  });

  it("resolves a stable winner in tie scenarios", () => {
    const winner = pickFinalCharacter(
      {
        "jiajing-emperor": 3,
        "yan-song": 3,
        "yan-shifan": 4,
        "xu-jie": 5,
        "gao-gong": 6,
        "zhang-juzheng": 7,
        "zhao-zhenji": 8,
        "hai-rui": 9,
        "hu-zongxian": 10,
        "lu-fang": 11,
        "yang-jinshui": 12,
        "chen-hong": 13,
        "zheng-bichang": 14,
        "he-maocai": 15,
        "wang-yongji": 16,
        "yu-wang": 17,
        "li-fei": 18,
        "qi-dazhu": 19,
        "yun-niang": 20,
        "shen-yishi": 21,
      },
      characters.map((character) => character.id),
    );

    expect(winner).toBe("jiajing-emperor");
  });

  it("returns a full result payload for complete answers", () => {
    const answers = Object.fromEntries(
      questions.map((question) => [question.id, question.options[0].id]),
    );

    const result = resolveQuizResult(answers);
    expect(result.characterId).toBeDefined();
    expect(Object.keys(result.distances)).toHaveLength(20);
    expect(result.normalizedScores.strategy).toBeGreaterThanOrEqual(1);
  });

  it("computes euclidean distances", () => {
    const normalizedScores = {
      strategy: 10,
      temper: 9,
      publicPrivate: 5,
      advanceRetreat: 3,
      emotionReason: 10,
    };

    const distances = calculateDistances(normalizedScores, characters);
    expect(distances["jiajing-emperor"]).toBe(0);
  });
});
