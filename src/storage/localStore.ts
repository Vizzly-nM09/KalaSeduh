import AsyncStorage from '@react-native-async-storage/async-storage';

import { GLOSSARY_DATA } from '@/data/glossary';
import { RECIPES_DATA } from '@/data/recipes';
import type { GlossaryItem, Recipe } from '@/types';
import { SEED_VERSION, STORAGE_KEYS } from '@/storage/keys';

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

  if (!Array.isArray(parsed)) {
    throw new Error('Invalid recipe data');
  }

  return parsed as Recipe[];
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

  if (!Array.isArray(parsed)) {
    throw new Error('Invalid glossary data');
  }

  return parsed as GlossaryItem[];
}
