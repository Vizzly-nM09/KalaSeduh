import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import type { ImperativeRouter } from 'expo-router';

import GlossaryFormScreen from '@/app/glossary/form';
import { useAppData } from '@/providers/AppDataProvider';
import type { AppDataContextValue } from '@/providers/AppDataProvider';
import type { GlossaryItem } from '@/types';

jest.mock('expo-router', () => ({
  useLocalSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock('@/providers/AppDataProvider', () => ({
  useAppData: jest.fn(),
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

const saveGlossaryItem = jest.fn<Promise<void>, [GlossaryItem]>();

const mockedUseAppData = jest.mocked(useAppData);
const mockedUseLocalSearchParams = jest.mocked(useLocalSearchParams);
const mockedUseRouter = jest.mocked(useRouter);

const GLOSSARY_ITEM: GlossaryItem = {
  id: 'gls-01',
  term: 'Ristretto',
  definition: 'Espresso dengan volume air yang lebih sedikit.',
  category: 'Istilah Seduh',
};

function createAppData(
  overrides: Partial<AppDataContextValue> = {}
): AppDataContextValue {
  return {
    recipes: [],
    glossary: [],
    isLoading: false,
    loadError: false,
    saveRecipe: jest.fn().mockResolvedValue(undefined),
    deleteRecipe: jest.fn().mockResolvedValue(undefined),
    saveGlossaryItem,
    deleteGlossaryItem: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

async function renderScreen() {
  return render(<GlossaryFormScreen />);
}

async function fillRequiredFields(term: string, definition: string) {
  await fireEvent.changeText(screen.getByLabelText('Istilah'), term);
  await fireEvent.changeText(screen.getByLabelText('Definisi'), definition);
}

beforeEach(() => {
  jest.clearAllMocks();
  saveGlossaryItem.mockResolvedValue(undefined);
  mockCanGoBack.mockReturnValue(false);
  mockedUseLocalSearchParams.mockReturnValue({});
  mockedUseRouter.mockReturnValue(mockRouter);
  mockedUseAppData.mockReturnValue(createAppData({ glossary: [GLOSSARY_ITEM] }));
});

describe('GlossaryFormScreen', () => {
  test('saves a new term with a generated gls id', async () => {
    await renderScreen();

    expect(screen.getByText('Istilah Baru')).toBeOnTheScreen();

    await fillRequiredFields('  V60  ', '  Metode seduh pour over.  ');
    await fireEvent.press(screen.getByRole('button', { name: 'Konversi Takaran' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveGlossaryItem).toHaveBeenCalledTimes(1));

    const saved = saveGlossaryItem.mock.calls[0][0];
    expect(saved.id).toMatch(/^gls-/);
    expect(saved.term).toBe('V60');
    expect(saved.definition).toBe('Metode seduh pour over.');
    expect(saved.category).toBe('Konversi Takaran');
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/glossary'));
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('uses back after saving when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);

    await renderScreen();

    await fillRequiredFields('V60', 'Metode seduh pour over.');
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveGlossaryItem).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(mockBack).toHaveBeenCalledTimes(1));

    expect(mockReplace).not.toHaveBeenCalled();
  });

  test('prefills the term in edit mode and saves with the same id', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: GLOSSARY_ITEM.id });

    await renderScreen();

    expect(screen.getByText('Ubah Istilah')).toBeOnTheScreen();
    expect(screen.getByLabelText('Istilah')).toHaveDisplayValue(GLOSSARY_ITEM.term);
    expect(screen.getByLabelText('Definisi')).toHaveDisplayValue(
      GLOSSARY_ITEM.definition
    );
    expect(screen.getByRole('button', { name: 'Istilah Seduh' })).toBeSelected();

    await fireEvent.changeText(
      screen.getByLabelText('Istilah'),
      'Ristretto Klasik'
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    await waitFor(() => expect(saveGlossaryItem).toHaveBeenCalledTimes(1));

    expect(saveGlossaryItem.mock.calls[0][0]).toMatchObject({
      id: GLOSSARY_ITEM.id,
      term: 'Ristretto Klasik',
      definition: GLOSSARY_ITEM.definition,
      category: GLOSSARY_ITEM.category,
    });
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/glossary'));
  });

  test('shows the not found state for an unknown id', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: 'gls-missing' });

    await renderScreen();

    expect(screen.getByText('Istilah tidak ditemukan')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Istilah')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Kembali' }));

    expect(mockReplace).toHaveBeenCalledWith('/glossary');
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('uses back from the not found state when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);
    mockedUseLocalSearchParams.mockReturnValue({ id: 'gls-missing' });

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Kembali' }));

    expect(mockBack).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
  });

  test('waits for stored data before mounting the edit form', async () => {
    mockedUseLocalSearchParams.mockReturnValue({ id: GLOSSARY_ITEM.id });
    mockedUseAppData.mockReturnValue(
      createAppData({ glossary: [GLOSSARY_ITEM], isLoading: true })
    );

    await renderScreen();

    expect(
      screen.getByRole('progressbar', { name: 'Memuat istilah' })
    ).toBeOnTheScreen();
    expect(screen.queryByLabelText('Istilah')).not.toBeOnTheScreen();
    expect(screen.queryByText('Istilah tidak ditemukan')).not.toBeOnTheScreen();
  });

  test('waits for stored data before mounting the create form', async () => {
    mockedUseAppData.mockReturnValue(
      createAppData({ glossary: [GLOSSARY_ITEM], isLoading: true })
    );

    await renderScreen();

    expect(screen.getByLabelText('Memuat istilah')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Istilah')).not.toBeOnTheScreen();
  });

  test('closes the create form to the glossary list when there is no history', async () => {
    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(mockReplace).toHaveBeenCalledWith('/glossary');
    expect(mockBack).not.toHaveBeenCalled();
  });

  test('closes the form with back when the router has history', async () => {
    mockCanGoBack.mockReturnValue(true);

    await renderScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(mockBack).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
  });

  test('shows a save error, stays on the form, and re-enables saving', async () => {
    saveGlossaryItem.mockRejectedValue(new Error('Gagal menyimpan istilah.'));

    await renderScreen();

    await fillRequiredFields('V60', 'Metode seduh pour over.');
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(await screen.findByText('Gagal menyimpan istilah.')).toBeOnTheScreen();
    expect(mockBack).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeEnabled();
  });
});
