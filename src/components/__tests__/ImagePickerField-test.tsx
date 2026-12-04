import { fireEvent, render, screen } from '@testing-library/react-native';
import { Platform, StyleSheet } from 'react-native';

import { ImagePickerField } from '@/components/ImagePickerField';
import { colors } from '@/constants/theme';
import type { ImagePickerFieldProps } from '@/components/ImagePickerField';

jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  const fadeIn = {
    duration: () => fadeIn,
  };

  return {
    __esModule: true,
    default: { View },
    FadeIn: fadeIn,
    useReducedMotion: () => false,
  };
});

const IMAGE = { uri: 'file:///recipe.jpg' };

function renderField(overrides: Partial<ImagePickerFieldProps> = {}) {
  return render(
    <ImagePickerField
      image={IMAGE}
      hasCustomImage={false}
      isPicking={false}
      onPick={jest.fn()}
      onRemove={jest.fn()}
      {...overrides}
    />
  );
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('ImagePickerField', () => {
  test('renders the current image', async () => {
    await renderField();

    const preview = screen.getByTestId('image-picker-preview');

    expect(preview.props.source).toEqual([IMAGE]);
    expect(preview).toHaveProp('contentFit', 'cover');
  });

  test('calls onPick from Pilih Foto when there is no custom image', async () => {
    const onPick = jest.fn();
    await renderField({ onPick });

    expect(screen.queryByRole('button', { name: 'Ganti Foto' })).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Pilih Foto' }));

    expect(onPick).toHaveBeenCalledTimes(1);
  });

  test('calls onPick from Ganti Foto when there is a custom image', async () => {
    const onPick = jest.fn();
    await renderField({ hasCustomImage: true, onPick });

    expect(screen.queryByRole('button', { name: 'Pilih Foto' })).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Ganti Foto' }));

    expect(onPick).toHaveBeenCalledTimes(1);
  });

  test('hides Hapus Foto when there is no custom image', async () => {
    await renderField({ hasCustomImage: false });

    expect(screen.queryByRole('button', { name: 'Hapus Foto' })).not.toBeOnTheScreen();
  });

  test('calls onRemove from Hapus Foto when there is a custom image', async () => {
    const onRemove = jest.fn();
    await renderField({ hasCustomImage: true, onRemove });

    await fireEvent.press(screen.getByRole('button', { name: 'Hapus Foto' }));

    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  test('shows a spinner and disables picking while isPicking is true', async () => {
    const onPick = jest.fn();
    await renderField({ isPicking: true, onPick });

    expect(screen.getByTestId('image-picker-spinner')).toBeOnTheScreen();

    const pickButton = screen.getByRole('button', { name: 'Pilih Foto' });
    expect(pickButton).toBeDisabled();

    await fireEvent.press(pickButton);
    expect(onPick).not.toHaveBeenCalled();
  });

  test('shows the error text in a polite live region', async () => {
    await renderField({ error: 'Izinkan akses galeri untuk memilih foto.' });

    const error = screen.getByText('Izinkan akses galeri untuk memilih foto.');

    expect(error).toHaveProp('accessibilityLiveRegion', 'polite');
    expect(StyleSheet.flatten(error.props.style).color).toBe(colors.danger);
  });

  test('shows the mobile-only note and no buttons on web', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    await renderField({ hasCustomImage: true });

    expect(screen.getByText('Upload foto tersedia di aplikasi mobile.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Ganti Foto' })).not.toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Hapus Foto' })).not.toBeOnTheScreen();
  });

  test('fades the preview in by default', async () => {
    await renderField();

    const frame = screen.getByTestId('image-picker-preview-frame');

    expect(frame.props.entering).toBeDefined();
  });

  test('skips the fade when reduced motion is enabled', async () => {
    const reanimated = jest.requireMock('react-native-reanimated') as {
      useReducedMotion: () => boolean;
    };
    jest.spyOn(reanimated, 'useReducedMotion').mockReturnValue(true);

    await renderField();

    const frame = screen.getByTestId('image-picker-preview-frame');

    expect(frame.props.entering).toBeUndefined();
  });
});
