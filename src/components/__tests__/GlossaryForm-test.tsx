import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { Alert, StyleSheet } from 'react-native';

import { GlossaryForm } from '@/components/GlossaryForm';
import { colors } from '@/constants/theme';
import { createGlossaryFormValues } from '@/lib/glossaryForm';
import type { GlossaryFormValues } from '@/lib/glossaryForm';

const INITIAL_VALUES: GlossaryFormValues = {
  term: 'Espresso',
  definition: 'Ekstraksi kopi pekat.',
  category: 'Ukuran Gilingan',
};

async function renderForm(overrides: Partial<ComponentProps<typeof GlossaryForm>> = {}) {
  const props: ComponentProps<typeof GlossaryForm> = {
    mode: 'create',
    initialValues: createGlossaryFormValues(),
    isSaving: false,
    onCancel: jest.fn(),
    onSubmit: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };

  return { ...(await render(<GlossaryForm {...props} />)), props };
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('GlossaryForm', () => {
  test('renders the initial values', async () => {
    await renderForm({ initialValues: INITIAL_VALUES });

    expect(screen.getByText('Istilah Baru')).toBeOnTheScreen();
    expect(screen.getByLabelText('Istilah')).toHaveDisplayValue('Espresso');
    expect(screen.getByLabelText('Definisi')).toHaveDisplayValue('Ekstraksi kopi pekat.');
    expect(screen.getByRole('button', { name: 'Ukuran Gilingan' })).toBeSelected();
  });

  test('shows the edit title in edit mode', async () => {
    await renderForm({ mode: 'edit', initialValues: INITIAL_VALUES });

    expect(screen.getByText('Ubah Istilah')).toBeOnTheScreen();
  });

  test('shows required errors on an empty save and does not call onSubmit', async () => {
    const { props } = await renderForm();

    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(screen.getByText('Istilah wajib diisi.')).toBeOnTheScreen();
    expect(screen.getByText('Definisi wajib diisi.')).toBeOnTheScreen();
    expect(props.onSubmit).not.toHaveBeenCalled();
  });

  test('calls onSubmit with trimmed values', async () => {
    const { props } = await renderForm();

    await fireEvent.changeText(screen.getByLabelText('Istilah'), '  Espresso  ');
    await fireEvent.changeText(screen.getByLabelText('Definisi'), '  Kopi pekat.  ');
    await fireEvent.press(screen.getByRole('button', { name: 'Konversi Takaran' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    expect(props.onSubmit).toHaveBeenCalledWith({
      term: 'Espresso',
      definition: 'Kopi pekat.',
      category: 'Konversi Takaran',
    });
  });

  test('shows the rejected submit error', async () => {
    const onSubmit = jest.fn().mockRejectedValue(new Error('Gagal menyimpan istilah.'));
    await renderForm({ onSubmit });

    await fireEvent.changeText(screen.getByLabelText('Istilah'), 'Espresso');
    await fireEvent.changeText(screen.getByLabelText('Definisi'), 'Kopi pekat.');
    await fireEvent.press(screen.getByRole('button', { name: 'Simpan' }));

    const error = await screen.findByText('Gagal menyimpan istilah.');
    expect(error).toBeOnTheScreen();
    expect(StyleSheet.flatten(error.props.style).color).toBe(colors.danger);
  });

  test('asks for confirmation when cancelling with dirty fields', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { props } = await renderForm();

    await fireEvent.changeText(screen.getByLabelText('Istilah'), 'Espresso');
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

  test('cancels directly when the form is clean', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { props } = await renderForm({ initialValues: INITIAL_VALUES });

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(alertSpy).not.toHaveBeenCalled();
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  test('shows the saving state from the header', async () => {
    await renderForm({ isSaving: true });

    expect(screen.getByTestId('form-header-spinner')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeDisabled();
  });
});
