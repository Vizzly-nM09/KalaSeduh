import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import type { ImperativeRouter } from 'expo-router';

import RecipeFormScreen from '@/app/recipe/form';
import { useAppData } from '@/providers/AppDataProvider';
import type { AppDataContextValue } from '@/providers/AppDataProvider';
import {
  copyRecipeImage,
  deleteRecipeImage,
  pickRecipeImage,
} from '@/storage/imageStorage';
import type { Recipe } from '@/types';

jest.mock('expo-router', () => ({
  useLocalSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock('@/providers/AppDataProvider', () => ({
  useAppData: jest.fn(),
}));

jest.mock('@/storage/imageStorage', () => ({
  pickRecipeImage: jest.fn(),
  copyRecipeImage: jest.fn(),
  deleteRecipeImage: jest.fn(),
}));

const mockBack = jest.fn();
const mockCanGoBack = jest.fn(() => false);
const mockReplace = jest.fn();
const mockRouter: ImperativeRouter = {
  back: mockBack,
  canGoBack: mockCanGoBack,
  push: jest.fn(),
  navigate: jest.fn(),
  replace: mockReplace,
  dismiss: jest.fn(),
  dismissTo: jest.fn(),
  dismissAll: jest.fn(),
  canDismiss: jest.fn(() => false),
  setParams: jest.fn(),
  reload: jest.fn(),
  prefetch: jest.fn(),
};

const saveRecipe = jest.fn<Promise<void>, [Recipe]>();

const mockedUseAppData = jest.mocked(useAppData);
const mockedUseLocalSearchParams = jest.mocked(useLocalSearchParams);
const mockedUseRouter = jest.mocked(useRouter);
const mockedPickRecipeImage = jest.mocked(pickRecipeImage);
const mockedCopyRecipeImage = jest.mocked(copyRecipeImage);
const mockedDeleteRecipeImage = jest.mocked(deleteRecipeImage);

const PICKED_IMAGE_URI = 'file:///picked.jpg';
const COPIED_IMAGE_URI = 'file:///documents/recipe-images/rec-copy.jpg';
const SAVED_IMAGE_URI = 'file:///documents/recipe-images/rec-01-saved.jpg';

const RECIPE: Recipe = {
  id: 'rec-01',
  title: 'Racikan Uji',
  description: 'Ringkasan uji',
  category: 'Manual Brew',
  flavorNotes: 'Jeruk',
  specs: {
    coffeeWeight: '18 gr',
    temperature: 'Dingin',
    grindSize: 'Fine',
    totalVolume: '250 ml',
  },
  ingredients: [{ name: 'Kopi', amount: '18 gr' }],
  steps: ['Langkah satu'],
  imageKey: 'v60-japanese-iced',
  imageUri: SAVED_IMAGE_URI,
};

function createAppData(
  overrides: Partial<AppDataContextValue> = {}
): AppDataContextValue {
  return {
    recipes: [],
    glossary: [],
    isLoading: false,
    loadError: false,
    saveRecipe,
    deleteRecipe: jest.fn().mockResolvedValue(undefined),
    saveGlossaryItem: jest.fn().mockResolvedValue(undefined),
    deleteGlossaryItem: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

async function renderScreen() {
  return render(<RecipeFormScreen />);
}

async function fillRequiredFields() {
  await fireEvent.changeText(screen.getByLabelText('Judul'), 'Racikan Uji');
  await fireEvent.changeText(screen.getByLabelText('Ringkasan'), 'Ringkasan uji');
  await fireEvent.changeText(screen.getByLabelText('Kopi (gr)'), '18');
  await fireEvent.changeText(screen.getByLabelText('Suhu'), 'Dingin');
  await fireEvent.changeText(screen.getByLabelText('Gilingan'), 'Fine');
  await fireEvent.changeText(screen.getByLabelText('Takaran (ml)'), '250');
  await fireEvent.changeText(screen.getByLabelText('Cara Meracik'), 'Langkah satu');
}

beforeEach(() => {
  jest.clearAllMocks();
  saveRecipe.mockResolvedValue(undefined);
  mockCanGoBack.mockReturnValue(false);
  mockedUseLocalSearchParams.mockReturnValue({});
  mockedUseRouter.mockReturnValue(mockRouter);
  mockedUseAppData.mockReturnValue(createAppData());
  mockedPickRecipeImage.mockResolvedValue({ status: 'cancelled' });
  mockedCopyRecipeImage.mockResolvedValue(COPIED_IMAGE_URI);
  mockedDeleteRecipeImage.mockResolvedValue(undefined);
});

describe('RecipeFormScreen', () => {
  test('saves a new recipe with a generated rec id', async () => {
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));

    await renderScreen();

    expect(screen.getByText('Racikan Baru')).toBeOnTheScreen();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveRecipe).toHaveBeenCalledTimes(1));

    const saved = saveRecipe.mock.calls[0][0];
    expect(saved.id).toMatch(/^rec-/);
    expect(saved.title).toBe('Racikan Uji');
    expect(saved.specs.coffeeWeight).toBe('18 gr');
    expect(saved.specs.totalVolume).toBe('250 ml');
    expect(saved.steps).toEqual(['Langkah satu']);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/'));
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('uses back after saving when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);

    await renderScreen();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveRecipe).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(mockBack).toHaveBeenCalledTimes(1));

    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByTestId('form-header-spinner')).toBeOnTheScreen();
  });

  test('prefills the recipe in edit mode and saves with the same id', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));

    await renderScreen();

    expect(screen.getByText('Ubah Racikan')).toBeOnTheScreen();
    expect(screen.getByLabelText('Judul')).toHaveDisplayValue(RECIPE.title);
    expect(screen.getByLabelText('Ringkasan')).toHaveDisplayValue(RECIPE.description);
    expect(screen.getByLabelText('Kopi (gr)')).toHaveDisplayValue('18');
    expect(screen.getByLabelText('Takaran (ml)')).toHaveDisplayValue('250');
    expect(screen.getByLabelText('Cara Meracik')).toHaveDisplayValue('Langkah satu');

    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveRecipe).toHaveBeenCalledTimes(1));

    expect(saveRecipe.mock.calls[0][0]).toMatchObject({
      id: RECIPE.id,
      title: RECIPE.title,
      imageKey: RECIPE.imageKey,
      imageUri: RECIPE.imageUri,
    });
    expect(mockedDeleteRecipeImage).not.toHaveBeenCalled();
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/'));
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('copies a picked image, saves it, and removes the old image file', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));
    mockedPickRecipeImage.mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE_URI,
    });
    mockedCopyRecipeImage.mockResolvedValue(COPIED_IMAGE_URI);

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Ganti Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveRecipe).toHaveBeenCalledTimes(1));

    expect(mockedCopyRecipeImage).toHaveBeenCalledWith(PICKED_IMAGE_URI, RECIPE.id);
    expect(saveRecipe.mock.calls[0][0].imageUri).toBe(COPIED_IMAGE_URI);
    await waitFor(() =>
      expect(mockedDeleteRecipeImage).toHaveBeenCalledWith(SAVED_IMAGE_URI)
    );
  });

  test('removes the saved image and deletes the old file', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Hapus Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveRecipe).toHaveBeenCalledTimes(1));

    expect(saveRecipe.mock.calls[0][0].imageUri).toBeUndefined();
    await waitFor(() =>
      expect(mockedDeleteRecipeImage).toHaveBeenCalledWith(SAVED_IMAGE_URI)
    );
  });

  test('shows an image copy error and does not save', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));
    mockedPickRecipeImage.mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE_URI,
    });
    mockedCopyRecipeImage.mockRejectedValue(new Error('disk full'));

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Ganti Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(await screen.findByText('Foto gagal disimpan.')).toBeOnTheScreen();
    expect(saveRecipe).not.toHaveBeenCalled();
    expect(mockedDeleteRecipeImage).not.toHaveBeenCalled();
    expect(mockBack).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeEnabled();
  });

  test('cleans up a copied image and re-enables saving when the save fails', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));
    mockedPickRecipeImage.mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE_URI,
    });
    mockedCopyRecipeImage.mockResolvedValue(COPIED_IMAGE_URI);
    saveRecipe.mockRejectedValue(new Error('Gagal menulis racikan.'));

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Ganti Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(await screen.findByText('Gagal menulis racikan.')).toBeOnTheScreen();
    expect(mockBack).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeEnabled();
    await waitFor(() =>
      expect(mockedDeleteRecipeImage).toHaveBeenCalledWith(COPIED_IMAGE_URI)
    );
    expect(mockedDeleteRecipeImage).not.toHaveBeenCalledWith(SAVED_IMAGE_URI);
  });

  test('shows the not found state for an unknown id', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: 'rec-missing' });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));

    await renderScreen();

    expect(screen.getByText('Racikan tidak ditemukan')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Judul')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Kembali' }));

    expect(mockReplace).toHaveBeenCalledWith('/');
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('uses back from the not found state when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockedUseLocalSearchParams.mockReturnValue({ id: 'rec-missing' });
    mockedUseAppData.mockReturnValue(createAppData({ recipes: [RECIPE] }));

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Kembali' }));

    expect(mockBack).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
  });

  test('waits for stored data before mounting the edit form', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: RECIPE.id });
    mockedUseAppData.mockReturnValue(
      createAppData({ recipes: [RECIPE], isLoading: true })
    );

    await renderScreen();

    expect(screen.getByLabelText('Memuat racikan')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Judul')).not.toBeOnTheScreen();
    expect(screen.queryByText('Racikan tidak ditemukan')).not.toBeOnTheScreen();
  });

  test('closes the create form to the list when there is no history', async () => {
    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(mockReplace).toHaveBeenCalledWith('/');
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('closes the create form with back when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(mockBack).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
