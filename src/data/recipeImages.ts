import type { ImageSourcePropType } from 'react-native';

import type { Recipe, RecipeImageKey } from '@/types';

export const RECIPE_IMAGES: Record<RecipeImageKey, ImageSourcePropType> = {
  'kopi-susu-gula-aren': require('../../assets/images/recipes/kopi-susu-gula-aren.jpg'),
  'v60-japanese-iced': require('../../assets/images/recipes/v60-japanese-iced.jpg'),
  'iced-americano-long-black': require('../../assets/images/recipes/iced-americano-long-black.jpg'),
  'spanish-iced-latte': require('../../assets/images/recipes/spanish-iced-latte.jpg'),
  'orange-espresso-tonic': require('../../assets/images/recipes/orange-espresso-tonic.jpg'),
};

export const RECIPE_PLACEHOLDER: ImageSourcePropType = require('../../assets/images/recipes/placeholder.png');

export function getRecipeImage(
  recipe: Pick<Recipe, 'imageKey' | 'imageUri'>
): ImageSourcePropType {
  if (recipe.imageUri) {
    return { uri: recipe.imageUri };
  }
  if (recipe.imageKey) {
    return RECIPE_IMAGES[recipe.imageKey];
  }
  return RECIPE_PLACEHOLDER;
}
