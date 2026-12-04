import AsyncStorage from '@react-native-async-storage/async-storage';

import { GLOSSARY_DATA } from '@/data/glossary';
import { RECIPES_DATA } from '@/data/recipes';
import { STORAGE_KEYS } from '@/storage/keys';
import {
  loadGlossary,
  loadRecipes,
  saveGlossary,
  saveRecipes,
} from '@/storage/localStore';

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

test('seeds recipes on first load', async () => {
  await expect(loadRecipes()).resolves.toEqual(RECIPES_DATA);
  await expect(AsyncStorage.getItem(STORAGE_KEYS.recipes)).resolves.toBe(
    JSON.stringify(RECIPES_DATA)
  );
});

test('returns stored recipes without reseeding', async () => {
  const stored = [RECIPES_DATA[0]];
  await AsyncStorage.setItem(STORAGE_KEYS.recipes, JSON.stringify(stored));

  await expect(loadRecipes()).resolves.toEqual(stored);
});

test('rejects corrupted recipe JSON', async () => {
  await AsyncStorage.setItem(STORAGE_KEYS.recipes, 'not json');

  await expect(loadRecipes()).rejects.toThrow('Invalid recipe data');
});

test('saves recipes', async () => {
  await saveRecipes([RECIPES_DATA[0]]);

  await expect(AsyncStorage.getItem(STORAGE_KEYS.recipes)).resolves.toBe(
    JSON.stringify([RECIPES_DATA[0]])
  );
});

test('does not reseed an empty recipe array', async () => {
  await saveRecipes([]);

  await expect(loadRecipes()).resolves.toEqual([]);
});

test('seeds glossary on first load', async () => {
  await expect(loadGlossary()).resolves.toEqual(GLOSSARY_DATA);
});

test('saves glossary', async () => {
  await saveGlossary([GLOSSARY_DATA[0]]);

  await expect(AsyncStorage.getItem(STORAGE_KEYS.glossary)).resolves.toBe(
    JSON.stringify([GLOSSARY_DATA[0]])
  );
});

test('does not reseed an empty glossary array', async () => {
  await saveGlossary([]);

  await expect(loadGlossary()).resolves.toEqual([]);
});
