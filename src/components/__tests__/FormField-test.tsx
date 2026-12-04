import { fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { FormField } from '@/components/FormField';
import { colors } from '@/constants/theme';

describe('FormField', () => {
  test('renders the label and the current value', async () => {
    await render(<FormField label="Judul" value="Kopi Susu" onChangeText={jest.fn()} />);

    expect(screen.getByText('Judul')).toBeOnTheScreen();
    expect(screen.getByDisplayValue('Kopi Susu')).toBeOnTheScreen();
  });

  test('calls onChangeText when the value changes', async () => {
    const onChangeText = jest.fn();
    await render(<FormField label="Judul" value="" onChangeText={onChangeText} />);

    await fireEvent.changeText(screen.getByLabelText('Judul'), 'Espresso');

    expect(onChangeText).toHaveBeenCalledWith('Espresso');
  });

  test('shows the error in a polite live region', async () => {
    await render(
      <FormField
        label="Judul"
        value=""
        onChangeText={jest.fn()}
        error="Judul wajib diisi."
      />
    );

    const error = screen.getByText('Judul wajib diisi.');

    expect(error).toHaveProp('accessibilityLiveRegion', 'polite');
    expect(StyleSheet.flatten(error.props.style).color).toBe(colors.danger);
  });

  test('uses focus styling on the input', async () => {
    await render(<FormField label="Judul" value="" onChangeText={jest.fn()} />);

    const input = screen.getByLabelText('Judul');
    await fireEvent(input, 'focus');

    expect(input).toHaveStyle({ borderColor: colors.accent });
  });

  test('renders a multiline input with top alignment when requested', async () => {
    await render(
      <FormField label="Langkah" value="" onChangeText={jest.fn()} multiline />
    );

    const input = screen.getByLabelText('Langkah');

    expect(input).toHaveProp('multiline', true);
    expect(input).toHaveProp('textAlignVertical', 'top');
    expect(input).toHaveStyle({ minHeight: 120 });
  });
});
