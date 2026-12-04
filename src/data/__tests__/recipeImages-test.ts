import {
  getRecipeImage,
  RECIPE_IMAGES,
  RECIPE_PLACEHOLDER,
} from '@/data/recipeImages';

describe('getRecipeImage', () => {
  test('prefers a user image URI', () => {
    expect(getRecipeImage({ imageUri: 'file:///photo.jpg' })).toEqual({
      uri: 'file:///photo.jpg',
    });
  });

  test('returns the seed image for an image key', () => {
    expect(getRecipeImage({ imageKey: 'kopi-susu-gula-aren' })).toBe(
      RECIPE_IMAGES['kopi-susu-gula-aren']
    );
  });

  test('falls back to the placeholder', () => {
    expect(getRecipeImage({})).toBe(RECIPE_PLACEHOLDER);
  });
});
