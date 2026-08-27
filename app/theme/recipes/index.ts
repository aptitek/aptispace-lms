import { avatarSlotRecipe } from "./avatar.recipe";
import { badgeRecipe } from "./badge.recipe";
import { buttonRecipe } from "./button.recipe";
import { cardSlotRecipe } from "./card.recipe";
import { dividerSlotRecipe } from "./divider.recipe";
import { fieldInputRecipe } from "./field.recipe";
import { guillocheSlotRecipe } from "./guilloche.recipe";
import { iconRecipe } from "./icon.recipe";
import { labelRecipe } from "./label.recipe";
import { ribbonRecipe } from "./ribbon.recipe";
import { toggleSlotRecipe } from "./toggle.recipe";

export const recipes = {
  badge: badgeRecipe,
  button: buttonRecipe,
  fieldInput: fieldInputRecipe,
  icon: iconRecipe,
  label: labelRecipe,
  ribbon: ribbonRecipe,
};

export const slotRecipes = {
  avatar: avatarSlotRecipe,
  card: cardSlotRecipe,
  dividerSlot: dividerSlotRecipe,
  guilloche: guillocheSlotRecipe,
  toggle: toggleSlotRecipe,
};

export {
  avatarSlotRecipe,
  badgeRecipe,
  buttonRecipe,
  cardSlotRecipe,
  dividerSlotRecipe,
  fieldInputRecipe,
  guillocheSlotRecipe,
  iconRecipe,
  labelRecipe,
  ribbonRecipe,
  toggleSlotRecipe,
};
