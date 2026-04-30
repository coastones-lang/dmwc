import { characters } from "../data/characters";
import { questions } from "../data/quiz";
import { dimensionKeys } from "../types/quiz";

const validate = () => {
  const validCharacterIds = new Set(characters.map((character) => character.id));

  if (questions.length !== 25) {
    throw new Error(`Expected 25 questions, received ${questions.length}.`);
  }
  if (characters.length !== 20) {
    throw new Error(`Expected 20 characters, received ${characters.length}.`);
  }

  for (const question of questions) {
    if (question.options.length !== 4) {
      throw new Error(`Question ${question.id} must contain 4 options.`);
    }
    for (const option of question.options) {
      for (const key of Object.keys(option.deltas)) {
        if (!dimensionKeys.includes(key as (typeof dimensionKeys)[number])) {
          throw new Error(`Invalid dimension key "${key}" in ${option.id}.`);
        }
      }
      for (const characterId of option.bonusCharacterIds ?? []) {
        if (!validCharacterIds.has(characterId)) {
          throw new Error(`Invalid bonus character "${characterId}" in ${option.id}.`);
        }
      }
    }
  }
};

validate();
