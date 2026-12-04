import { act, renderHook, waitFor } from '@testing-library/react-native';

import { GLOSSARY_DATA } from '@/data/glossary';
import { RECIPES_DATA } from '@/data/recipes';
import { AppDataProvider, useAppData } from '@/providers/AppDataProvider';
import type { GlossaryItem, Recipe } from '@/types';
import { deleteRecipeImage } from '@/storage/imageStorage';
import {
  loadGlossary,
  loadRecipes,
  saveGlossary,
  saveRecipes,
} from '@/storage/localStore';

jest.mock('@/storage/localStore', () => ({
  loadRecipes: jest.fn(),
  loadGlossary: jest.fn(),
  saveRecipes: jest.fn(),
  saveGlossary: jest.fn(),
}));

jest.mock('@/storage/imageStorage', () => ({
  deleteRecipeImage: jest.fn(),
}));

const mockedLoadRecipes = loadRecipes as jest.MockedFunction<typeof loadRecipes>;
const mockedLoadGlossary = loadGlossary as jest.MockedFunction<typeof loadGlossary>;
const mockedSaveRecipes = saveRecipes as jest.MockedFunction<typeof saveRecipes>;
const mockedSaveGlossary = saveGlossary as jest.MockedFunction<typeof saveGlossary>;
const mockedDeleteRecipeImage = deleteRecipeImage as jest.MockedFunction<
  typeof deleteRecipeImage
>;

beforeEach(() => {
  jest.clearAllMocks();
  mockedLoadRecipes.mockResolvedValue(RECIPES_DATA);
  mockedLoadGlossary.mockResolvedValue(GLOSSARY_DATA);
  mockedSaveRecipes.mockResolvedValue();
  mockedSaveGlossary.mockResolvedValue();
  mockedDeleteRecipeImage.mockResolvedValue();
});

async function renderProvider() {
  return renderHook(() => useAppData(), { wrapper: AppDataProvider });
}

test('loads stored data and clears the loading state', async () => {
  const storedRecipe = { ...RECIPES_DATA[0], title: 'Stored Recipe' };
  const storedTerm = { ...GLOSSARY_DATA[0], term: 'Stored Term' };
  let resolveRecipes: (value: Recipe[]) => void = () => {};
  let resolveGlossary: (value: GlossaryItem[]) => void = () => {};

  mockedLoadRecipes.mockReturnValue(
    new Promise<Recipe[]>((resolve) => {
      resolveRecipes = resolve;
    })
  );
  mockedLoadGlossary.mockReturnValue(
    new Promise<GlossaryItem[]>((resolve) => {
      resolveGlossary = resolve;
    })
  );

  const { result } = await renderProvider();

  expect(result.current.isLoading).toBe(true);

  await act(async () => {
    resolveRecipes([storedRecipe]);
    resolveGlossary([storedTerm]);
  });
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.recipes).toEqual([storedRecipe]);
  expect(result.current.glossary).toEqual([storedTerm]);
});

test('loads seed data and reports a load error when storage fails', async () => {
  mockedLoadRecipes.mockRejectedValue(new Error('load failed'));

  const { result } = await renderProvider();

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.loadError).toBe(true);
  expect(result.current.recipes).toEqual(RECIPES_DATA);
});

test('adds a new recipe and persists it', async () => {
  mockedLoadRecipes.mockResolvedValue([]);
  mockedLoadGlossary.mockResolvedValue([]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  const recipe = { ...RECIPES_DATA[0], id: 'rec-new', title: 'New Recipe' };
  await act(async () => {
    await result.current.saveRecipe(recipe);
  });

  expect(mockedSaveRecipes).toHaveBeenCalledWith([recipe]);
  expect(result.current.recipes).toEqual([recipe]);
});

test('replaces an existing recipe', async () => {
  const existing = { ...RECIPES_DATA[0] };
  mockedLoadRecipes.mockResolvedValue([existing]);
  mockedLoadGlossary.mockResolvedValue([]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  const updated = { ...existing, title: 'Updated Recipe' };
  await act(async () => {
    await result.current.saveRecipe(updated);
  });

  expect(mockedSaveRecipes).toHaveBeenCalledWith([updated]);
  expect(result.current.recipes).toEqual([updated]);
});

test('deletes a recipe and cleans up its image', async () => {
  const existing = { ...RECIPES_DATA[0], imageUri: 'file:///photo.jpg' };
  mockedLoadRecipes.mockResolvedValue([existing]);
  mockedLoadGlossary.mockResolvedValue([]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  await act(async () => {
    await result.current.deleteRecipe(existing.id);
  });

  expect(mockedSaveRecipes).toHaveBeenCalledWith([]);
  expect(result.current.recipes).toEqual([]);
  expect(mockedDeleteRecipeImage).toHaveBeenCalledWith('file:///photo.jpg');
});

test('adds and updates a glossary item', async () => {
  mockedLoadRecipes.mockResolvedValue([]);
  mockedLoadGlossary.mockResolvedValue([]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  const item = { ...GLOSSARY_DATA[0], id: 'gls-new', term: 'New Term' };
  await act(async () => {
    await result.current.saveGlossaryItem(item);
  });
  expect(result.current.glossary).toEqual([item]);

  const updated = { ...item, term: 'Updated Term' };
  await act(async () => {
    await result.current.saveGlossaryItem(updated);
  });

  expect(mockedSaveGlossary).toHaveBeenCalledWith([updated]);
  expect(result.current.glossary).toEqual([updated]);
});

test('deletes a glossary item', async () => {
  const existing = { ...GLOSSARY_DATA[0] };
  mockedLoadRecipes.mockResolvedValue([]);
  mockedLoadGlossary.mockResolvedValue([existing]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  await act(async () => {
    await result.current.deleteGlossaryItem(existing.id);
  });

  expect(mockedSaveGlossary).toHaveBeenCalledWith([]);
  expect(result.current.glossary).toEqual([]);
});

test('leaves the previous state unchanged when a recipe write fails', async () => {
  const existing = { ...RECIPES_DATA[0] };
  mockedLoadRecipes.mockResolvedValue([existing]);
  mockedLoadGlossary.mockResolvedValue([]);
  const { result } = await renderProvider();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  mockedSaveRecipes.mockRejectedValue(new Error('write failed'));

  const updated = { ...existing, title: 'Should Not Stick' };
  await act(async () => {
    await expect(result.current.saveRecipe(updated)).rejects.toThrow('write failed');
  });

  expect(result.current.recipes).toEqual([existing]);
});
