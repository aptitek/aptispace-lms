import { badgeRecipe } from "./badge.recipe";
import { buttonRecipe } from "./button.recipe";
import { cardSlotRecipe } from "./card.recipe";
import { fieldInputRecipe } from "./field.recipe";
import { ribbonRecipe } from "./ribbon.recipe";
import { toggleTrackRecipe } from "./toggle.recipe";

export const recipes = {
  badge: badgeRecipe,
  button: buttonRecipe,
  fieldInput: fieldInputRecipe,
  ribbon: ribbonRecipe,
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
  ribbonRecipe,
  toggleTrackRecipe,
};
