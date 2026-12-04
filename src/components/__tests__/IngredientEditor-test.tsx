import { fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { IngredientEditor } from '@/components/IngredientEditor';
import { colors } from '@/constants/theme';
import type { Ingredient } from '@/types';

jest.mock('lucide-react-native', () => {
  function MockIcon() {
    return null;
  }

  return { Plus: MockIcon, X: MockIcon };
});

const INGREDIENTS: Ingredient[] = [
  { name: 'Espresso', amount: '30 ml' },
  { name: 'Susu', amount: '150 ml' },
];

describe('IngredientEditor', () => {
  test('renders one row per ingredient', async () => {
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={jest.fn()} />);

    expect(screen.getByLabelText('Nama bahan 1')).toHaveDisplayValue('Espresso');
    expect(screen.getByLabelText('Takaran bahan 1')).toHaveDisplayValue('30 ml');
    expect(screen.getByLabelText('Nama bahan 2')).toHaveDisplayValue('Susu');
    expect(screen.getByLabelText('Takaran bahan 2')).toHaveDisplayValue('150 ml');
  });

  test('appends an empty row when Tambah Bahan is pressed', async () => {
    const onChange = jest.fn();
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={onChange} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Tambah Bahan' }));

    expect(onChange).toHaveBeenCalledWith([...INGREDIENTS, { name: '', amount: '' }]);
  });

  test('adds the first row from an empty list', async () => {
    const onChange = jest.fn();
    await render(<IngredientEditor ingredients={[]} onChange={onChange} />);

    expect(screen.queryByLabelText('Nama bahan 1')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Tambah Bahan' }));

    expect(onChange).toHaveBeenCalledWith([{ name: '', amount: '' }]);
  });

  test('updates the edited name without mutating the source array', async () => {
    const onChange = jest.fn();
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={onChange} />);

    await fireEvent.changeText(screen.getByLabelText('Nama bahan 2'), 'Susu UHT');

    const nextIngredients = onChange.mock.calls[0][0] as Ingredient[];
    expect(nextIngredients).toEqual([
      { name: 'Espresso', amount: '30 ml' },
      { name: 'Susu UHT', amount: '150 ml' },
    ]);
    expect(nextIngredients).not.toBe(INGREDIENTS);
    expect(INGREDIENTS[1].name).toBe('Susu');
  });

  test('updates the amount of the edited row', async () => {
    const onChange = jest.fn();
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={onChange} />);

    await fireEvent.changeText(screen.getByLabelText('Takaran bahan 1'), '40 ml');

    expect(onChange).toHaveBeenCalledWith([
      { name: 'Espresso', amount: '40 ml' },
      { name: 'Susu', amount: '150 ml' },
    ]);
  });

  test('removes the pressed row', async () => {
    const onChange = jest.fn();
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={onChange} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Hapus bahan 1' }));

    expect(onChange).toHaveBeenCalledWith([{ name: 'Susu', amount: '150 ml' }]);
  });

  test('uses the FormField focus styling', async () => {
    await render(<IngredientEditor ingredients={INGREDIENTS} onChange={jest.fn()} />);

    const input = screen.getByLabelText('Nama bahan 1');
    await fireEvent(input, 'focus');

    expect(input).toHaveStyle({ borderColor: colors.accent });
  });

  test('shows the error text in a polite live region', async () => {
    await render(
      <IngredientEditor
        ingredients={[]}
        onChange={jest.fn()}
        error="Tambahkan minimal satu bahan."
      />
    );

    const error = screen.getByText('Tambahkan minimal satu bahan.');

    expect(error).toHaveProp('accessibilityLiveRegion', 'polite');
    expect(StyleSheet.flatten(error.props.style).color).toBe(colors.danger);
  });
});
