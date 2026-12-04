import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { Alert, StyleSheet } from 'react-native';

import { RecipeForm } from '@/components/RecipeForm';
import { colors } from '@/constants/theme';
import { createRecipeFormValues } from '@/lib/recipeForm';
import type { RecipeFormValues } from '@/lib/recipeForm';
import type { PickImageResult } from '@/storage/imageStorage';

const CURRENT_IMAGE = { uri: 'file:///current.jpg' };
const FALLBACK_IMAGE = { uri: 'file:///fallback.jpg' };
const PICKED_IMAGE = { uri: 'file:///picked.jpg' };

const INITIAL_VALUES: RecipeFormValues = {
  ...createRecipeFormValues(),
  title: 'Racikan Awal',
  description: 'Ringkasan awal',
  category: 'Manual Brew',
  coffee: '15',
  temperature: 'Panas',
  grindSize: 'Medium',
  totalVolume: '200',
  flavorNotes: 'Jeruk',
  ingredients: [
    { name: 'Kopi', amount: '15 gr' },
    { name: 'Air', amount: '200 ml' },
  ],
  stepsText: 'Langkah awal',
};

async function renderForm(overrides: Partial<ComponentProps<typeof RecipeForm>> = {}) {
  const props: ComponentProps<typeof RecipeForm> = {
    mode: 'create',
    initialValues: createRecipeFormValues(),
    currentImage: CURRENT_IMAGE,
    fallbackImage: FALLBACK_IMAGE,
    hasCustomImage: false,
    isSaving: false,
    onCancel: jest.fn(),
    onSubmit: jest.fn().mockResolvedValue(undefined),
    onPickImage: jest.fn().mockResolvedValue({ status: 'cancelled' } satisfies PickImageResult),
    ...overrides,
  };

  return { ...(await render(<RecipeForm {...props} />)), props };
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

afterEach(() => {
  jest.restoreAllMocks();
});

describe('RecipeForm', () => {
  test('renders the initial values', async () => {
    await renderForm({ initialValues: INITIAL_VALUES, hasCustomImage: true });

    expect(screen.getByText('Foto Minuman')).toBeOnTheScreen();
    expect(screen.getByText('Info Dasar')).toBeOnTheScreen();
    expect(screen.getByText('Spesifikasi')).toBeOnTheScreen();
    expect(screen.getByText('Profil Rasa')).toBeOnTheScreen();
    expect(screen.getByText('Bahan')).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'Cara Meracik' })).toBeOnTheScreen();

    expect(screen.getByLabelText('Judul')).toHaveDisplayValue('Racikan Awal');
    expect(screen.getByLabelText('Ringkasan')).toHaveDisplayValue('Ringkasan awal');
    expect(screen.getByRole('button', { name: 'Manual Brew' })).toBeSelected();
    expect(screen.getByLabelText('Kopi (gr)')).toHaveDisplayValue('15');
    expect(screen.getByLabelText('Suhu')).toHaveDisplayValue('Panas');
    expect(screen.getByLabelText('Gilingan')).toHaveDisplayValue('Medium');
    expect(screen.getByLabelText('Takaran (ml)')).toHaveDisplayValue('200');
    expect(screen.getByLabelText('Profil Rasa (opsional)')).toHaveDisplayValue('Jeruk');
    expect(screen.getByLabelText('Nama bahan 1')).toHaveDisplayValue('Kopi');
    expect(screen.getByLabelText('Takaran bahan 1')).toHaveDisplayValue('15 gr');
    expect(screen.getByLabelText('Nama bahan 2')).toHaveDisplayValue('Air');
    expect(screen.getByLabelText('Takaran bahan 2')).toHaveDisplayValue('200 ml');
    expect(screen.getByLabelText('Cara Meracik')).toHaveDisplayValue('Langkah awal');
    expect(screen.getByTestId('image-picker-preview').props.source).toEqual([CURRENT_IMAGE]);
  });

  test('shows the create title by default and the edit title in edit mode', async () => {
    await renderForm();
    expect(screen.getByText('Racikan Baru')).toBeOnTheScreen();

    await screen.unmount();
    await renderForm({ mode: 'edit', initialValues: INITIAL_VALUES });
    expect(screen.getByText('Ubah Racikan')).toBeOnTheScreen();
  });

  test('shows required errors on an empty save and does not call onSubmit', async () => {
    const { props } = await renderForm();

    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(screen.getByText('Judul wajib diisi.')).toBeOnTheScreen();
    expect(screen.getByText('Ringkasan wajib diisi.')).toBeOnTheScreen();
    expect(screen.getByText('Isi jumlah kopi dalam gram.')).toBeOnTheScreen();
    expect(screen.getByText('Suhu wajib diisi.')).toBeOnTheScreen();
    expect(screen.getByText('Gilingan wajib diisi.')).toBeOnTheScreen();
    expect(screen.getByText('Isi takaran dalam ml.')).toBeOnTheScreen();
    expect(screen.getByText('Tulis minimal satu langkah.')).toBeOnTheScreen();
    expect(props.onSubmit).not.toHaveBeenCalled();
  });

  test('calls onSubmit with the form values, no pending image, and no removal', async () => {
    const { props } = await renderForm();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(props.onSubmit).toHaveBeenCalledWith(
      {
        ...createRecipeFormValues(),
        title: 'Racikan Uji',
        description: 'Ringkasan uji',
        coffee: '18',
        temperature: 'Dingin',
        grindSize: 'Fine',
        totalVolume: '250',
        stepsText: 'Langkah satu',
      },
      undefined,
      false
    );
  });

  test('previews a picked image and passes it as the pending image uri', async () => {
    const onPickImage = jest.fn().mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE.uri,
    } satisfies PickImageResult);
    const { props } = await renderForm({ onPickImage });

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));

    expect(onPickImage).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('image-picker-preview').props.source).toEqual([PICKED_IMAGE]);
    expect(screen.getByRole('button', { name: 'Ganti Foto' })).toBeOnTheScreen();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(props.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Racikan Uji' }),
      PICKED_IMAGE.uri,
      false
    );
  });

  test('removes a newly picked image before saving without removing the saved image', async () => {
    const onPickImage = jest.fn().mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE.uri,
    } satisfies PickImageResult);
    const { props } = await renderForm({ onPickImage });

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Hapus Foto' }));

    expect(screen.getByTestId('image-picker-preview').props.source).toEqual([CURRENT_IMAGE]);
    expect(screen.queryByRole('button', { name: 'Hapus Foto' })).not.toBeOnTheScreen();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(props.onSubmit).toHaveBeenCalledWith(expect.anything(), undefined, false);
  });

  test('Hapus Foto asks to remove the saved image and shows the fallback', async () => {
    const { props } = await renderForm({ hasCustomImage: true });

    await fireEvent.press(screen.getByRole('button', { name: 'Hapus Foto' }));

    expect(screen.getByTestId('image-picker-preview').props.source).toEqual([FALLBACK_IMAGE]);
    expect(screen.queryByRole('button', { name: 'Hapus Foto' })).not.toBeOnTheScreen();

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(props.onSubmit).toHaveBeenCalledWith(expect.anything(), undefined, true);
  });

  test('shows the alert when photo permission is denied', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const onPickImage = jest
      .fn()
      .mockResolvedValue({ status: 'denied' } satisfies PickImageResult);
    await renderForm({ onPickImage });

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));

    expect(alertSpy).toHaveBeenCalledWith(
      'Izin foto diperlukan',
      'Aktifkan akses galeri untuk menambahkan foto.'
    );
  });

  test('does nothing when the picker is cancelled', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { props } = await renderForm();

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));

    expect(props.onPickImage).toHaveBeenCalledTimes(1);
    expect(alertSpy).not.toHaveBeenCalled();
    expect(screen.getByTestId('image-picker-preview').props.source).toEqual([CURRENT_IMAGE]);
    expect(screen.queryByRole('button', { name: 'Ganti Foto' })).not.toBeOnTheScreen();
  });

  test('shows an alert and clears picking when the picker rejects', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const onPickImage = jest.fn().mockRejectedValue(new Error('picker failed'));
    await renderForm({ onPickImage });

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));

    expect(alertSpy).toHaveBeenCalledWith('Gagal membuka galeri', 'Coba lagi.');
    expect(screen.queryByTestId('image-picker-spinner')).not.toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Pilih Foto' })).toBeEnabled();
  });

  test('shows the rejected submit error', async () => {
    const onSubmit = jest.fn().mockRejectedValue(new Error('Gagal menyimpan racikan.'));
    await renderForm({ onSubmit });

    await fillRequiredFields();
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    const error = await screen.findByText('Gagal menyimpan racikan.');
    expect(error).toBeOnTheScreen();
    expect(StyleSheet.flatten(error.props.style).color).toBe(colors.danger);
  });

  test('asks for confirmation when cancelling with dirty fields', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { props } = await renderForm();

    await fireEvent.changeText(screen.getByLabelText('Judul'), 'Judul berubah');
    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(props.onCancel).not.toHaveBeenCalled();
    expect(alertSpy).toHaveBeenCalledWith(
      'Buang perubahan?',
      'Perubahan yang belum disimpan akan hilang.',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Buang', style: 'destructive', onPress: props.onCancel },
      ]
    );

    const buttons = alertSpy.mock.calls[0][2];
    buttons?.find((button) => button.text === 'Buang')?.onPress?.();

    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  test('asks for confirmation when cancelling with a pending image', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const onPickImage = jest.fn().mockResolvedValue({
      status: 'picked',
      uri: PICKED_IMAGE.uri,
    } satisfies PickImageResult);
    await renderForm({ onPickImage });

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(alertSpy).toHaveBeenCalledWith(
      'Buang perubahan?',
      'Perubahan yang belum disimpan akan hilang.',
      expect.any(Array)
    );
  });

  test('cancels directly when the form is clean', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { props } = await renderForm();

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(alertSpy).not.toHaveBeenCalled();
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  test('adds and removes ingredient rows', async () => {
    await renderForm();

    await fireEvent.press(screen.getByRole('button', { name: 'Tambah Bahan' }));
    expect(screen.getByLabelText('Nama bahan 1')).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByLabelText('Nama bahan 1'), 'Gula');
    await fireEvent.changeText(screen.getByLabelText('Takaran bahan 1'), '5 gr');
    expect(screen.getByLabelText('Nama bahan 1')).toHaveDisplayValue('Gula');

    await fireEvent.press(screen.getByRole('button', { name: 'Hapus bahan 1' }));
    expect(screen.queryByLabelText('Nama bahan 1')).not.toBeOnTheScreen();
  });

  test('shows the saving state from the header', async () => {
    await renderForm({ isSaving: true });

    expect(screen.getByTestId('form-header-spinner')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeDisabled();
  });
});
