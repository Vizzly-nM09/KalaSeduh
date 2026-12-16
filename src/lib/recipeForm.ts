import type {
  Ingredient,
  Recipe,
  RecipeCategoryValue,
  RecipeImageKey,
  RecipeInput,
} from '@/types';

export interface RecipeFormValues {
  title: string;
  description: string;
  category: RecipeCategoryValue;
  coffee: string;
  temperature: string;
  grindSize: string;
  totalVolume: string;
  flavorNotes: string;
  ingredients: Ingredient[];
  stepsText: string;
  imageKey?: RecipeImageKey;
  imageUri?: string;
}

export type RecipeFormErrors = Partial<
  Record<
    | 'title'
    | 'description'
    | 'coffee'
    | 'temperature'
    | 'grindSize'
    | 'totalVolume'
    | 'steps'
    | 'ingredients',
    string
  >
>;

export const DEFAULT_RECIPE_CATEGORY: RecipeCategoryValue = 'Espresso Based';

export function parseMeasurement(value: string): string {
  return value.replace(/\s*(gr|ml)\s*$/i, '').trim();
}

export function formatMeasurement(value: string, unit: 'gr' | 'ml'): string {
  return `${value.trim()} ${unit}`;
}

export function createRecipeFormValues(recipe?: Recipe): RecipeFormValues {
  return {
    title: recipe?.title ?? '',
    description: recipe?.description ?? '',
    category: recipe?.category ?? DEFAULT_RECIPE_CATEGORY,
    coffee: recipe ? parseMeasurement(recipe.specs.coffeeWeight) : '',
    temperature: recipe?.specs.temperature ?? '',
    grindSize: recipe?.specs.grindSize ?? '',
    totalVolume: recipe ? parseMeasurement(recipe.specs.totalVolume) : '',
    flavorNotes: recipe?.flavorNotes ?? '',
    ingredients: recipe
      ? recipe.ingredients.map((ingredient) => ({ ...ingredient }))
      : [],
    stepsText: recipe ? recipe.steps.join('\n') : '',
    imageKey: recipe?.imageKey,
    imageUri: recipe?.imageUri,
  };
}

export function validateRecipeForm(values: RecipeFormValues): RecipeFormErrors {
  const errors: RecipeFormErrors = {};
  const coffee = Number(values.coffee.replace(',', '.'));
  const totalVolume = Number(values.totalVolume.replace(',', '.'));
  const hasPartialIngredient = values.ingredients.some((ingredient) => {
    const name = ingredient.name.trim();
    const amount = ingredient.amount.trim();
    return (name.length > 0) !== (amount.length > 0);
  });

  if (!values.title.trim()) {
    errors.title = 'Judul wajib diisi.';
  }
  if (!values.description.trim()) {
    errors.description = 'Ringkasan wajib diisi.';
  }
  if (!values.coffee.trim() || !Number.isFinite(coffee) || coffee <= 0) {
    errors.coffee = 'Isi jumlah kopi dalam gram.';
  }
  if (!values.temperature.trim()) {
    errors.temperature = 'Suhu wajib diisi.';
  }
  if (!values.grindSize.trim()) {
    errors.grindSize = 'Gilingan wajib diisi.';
  }
  if (!values.totalVolume.trim() || !Number.isFinite(totalVolume) || totalVolume <= 0) {
    errors.totalVolume = 'Isi takaran dalam ml.';
  }
  if (values.stepsText.split('\n').every((step) => !step.trim())) {
    errors.steps = 'Tulis minimal satu langkah.';
  }
  if (hasPartialIngredient) {
    errors.ingredients = 'Lengkapi nama dan takaran bahan.';
  }

  return errors;
}

export function toRecipeInput(values: RecipeFormValues): RecipeInput {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category,
    flavorNotes: values.flavorNotes.trim(),
    specs: {
      coffeeWeight: formatMeasurement(values.coffee, 'gr'),
      temperature: values.temperature.trim(),
      grindSize: values.grindSize.trim(),
      totalVolume: formatMeasurement(values.totalVolume, 'ml'),
    },
    ingredients: values.ingredients
      .map((ingredient) => ({
        name: ingredient.name.trim(),
        amount: ingredient.amount.trim(),
      }))
      .filter((ingredient) => ingredient.name.length > 0 && ingredient.amount.length > 0),
    steps: values.stepsText
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean),
    imageKey: values.imageKey,
    imageUri: values.imageUri,
  };
}
