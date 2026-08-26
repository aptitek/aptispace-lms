import { conditions } from "./conditions";
import { tokens, keyframes } from "./tokens";
import { semanticTokens } from "./semantic-tokens";
import { recipes, slotRecipes } from "./recipes";

export const theme = {
  extend: {
    tokens,
    semanticTokens,
    recipes,
    slotRecipes,
    keyframes,
  },
};

export { conditions, tokens, semanticTokens, recipes, slotRecipes, keyframes };
