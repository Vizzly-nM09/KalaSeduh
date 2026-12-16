import AsyncStorage from '@react-native-async-storage/async-storage';

import { GLOSSARY_DATA } from '@/data/glossary';
import { RECIPES_DATA } from '@/data/recipes';
import type { GlossaryItem, Recipe } from '@/types';
import { SEED_VERSION, STORAGE_KEYS } from '@/storage/keys';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isRecipe(value: unknown): value is Recipe {
  if (!isRecord(value) || !isRecord(value.specs)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.category === 'string' &&
    typeof value.flavorNotes === 'string' &&
    typeof value.description === 'string' &&
    typeof value.specs.coffeeWeight === 'string' &&
    typeof value.specs.temperature === 'string' &&
    typeof value.specs.grindSize === 'string' &&
    typeof value.specs.totalVolume === 'string' &&
    Array.isArray(value.ingredients) &&
    value.ingredients.every(
      (ingredient) =>
        isRecord(ingredient) &&
        typeof ingredient.name === 'string' &&
        typeof ingredient.amount === 'string'
    ) &&
    Array.isArray(value.steps) &&
    value.steps.every((step) => typeof step === 'string') &&
    (value.imageUri === undefined || typeof value.imageUri === 'string')
  );
}

function isGlossaryItem(value: unknown): value is GlossaryItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.term === 'string' &&
    typeof value.category === 'string' &&
    typeof value.definition === 'string'
  );
}

function cloneRecipe(recipe: Recipe): Recipe {
  return {
    ...recipe,
    specs: { ...recipe.specs },
    ingredients: recipe.ingredients.map((ingredient) => ({ ...ingredient })),
    steps: [...recipe.steps],
  };
}

function cloneGlossaryItem(item: GlossaryItem): GlossaryItem {
  return { ...item };
}

export async function saveRecipes(recipes: Recipe[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.recipes, JSON.stringify(recipes));
}

export async function saveGlossary(items: GlossaryItem[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.glossary, JSON.stringify(items));
}

export async function loadRecipes(): Promise<Recipe[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEYS.recipes);

  if (stored === null) {
    const seeded = RECIPES_DATA.map(cloneRecipe);
    await saveRecipes(seeded);
    await AsyncStorage.setItem(STORAGE_KEYS.seedVersion, String(SEED_VERSION));
    return seeded;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error('Invalid recipe data');
  }

  if (!Array.isArray(parsed) || !parsed.every(isRecipe)) {
    throw new Error('Invalid recipe data');
  }

  return parsed;
}

export async function loadGlossary(): Promise<GlossaryItem[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEYS.glossary);

  if (stored === null) {
    const seeded = GLOSSARY_DATA.map(cloneGlossaryItem);
    await saveGlossary(seeded);
    await AsyncStorage.setItem(STORAGE_KEYS.seedVersion, String(SEED_VERSION));
    return seeded;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error('Invalid glossary data');
  }

  if (!Array.isArray(parsed) || !parsed.every(isGlossaryItem)) {
    throw new Error('Invalid glossary data');
  }

  return parsed;
}
