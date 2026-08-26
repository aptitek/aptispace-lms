import { badgeRecipe } from "./badge.recipe";
import { buttonRecipe } from "./button.recipe";
import { cardSlotRecipe } from "./card.recipe";
import { fieldInputRecipe } from "./field.recipe";
import { toggleTrackRecipe } from "./toggle.recipe";

export const recipes = {
  badge: badgeRecipe,
  button: buttonRecipe,
  fieldInput: fieldInputRecipe,
  toggleTrack: toggleTrackRecipe,
};

export const slotRecipes = {
  card: cardSlotRecipe,
};

export {
  badgeRecipe,
  buttonRecipe,
  cardSlotRecipe,
  fieldInputRecipe,
  toggleTrackRecipe,
};
