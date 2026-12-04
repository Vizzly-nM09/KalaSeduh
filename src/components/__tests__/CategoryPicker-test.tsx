import { fireEvent, render, screen } from '@testing-library/react-native';

import { CategoryPicker } from '@/components/CategoryPicker';

const CATEGORIES = ['Espresso Based', 'Manual Brew', 'Kopi Susu'] as const;

describe('CategoryPicker', () => {
  test('renders every category', async () => {
    await render(
      <CategoryPicker
        label="Kategori"
        categories={CATEGORIES}
        value="Espresso Based"
        onChange={jest.fn()}
      />
    );

    expect(screen.getByText('Kategori')).toBeOnTheScreen();
    for (const category of CATEGORIES) {
      expect(screen.getByRole('button', { name: category })).toBeOnTheScreen();
    }
  });

  test('marks the selected category', async () => {
    await render(
      <CategoryPicker
        label="Kategori"
        categories={CATEGORIES}
        value="Manual Brew"
        onChange={jest.fn()}
      />
    );

    expect(screen.getByRole('button', { name: 'Manual Brew' })).toBeSelected();
    expect(
      screen.getByRole('button', { name: 'Espresso Based' })
    ).not.toBeSelected();
  });

  test('calls onChange with the pressed category', async () => {
    const onChange = jest.fn();
    await render(
      <CategoryPicker
        label="Kategori"
        categories={CATEGORIES}
        value="Espresso Based"
        onChange={onChange}
      />
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Kopi Susu' }));

    expect(onChange).toHaveBeenCalledWith('Kopi Susu');
  });
});
