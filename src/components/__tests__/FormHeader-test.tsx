import { fireEvent, render, screen } from '@testing-library/react-native';

import { FormHeader } from '@/components/FormHeader';

describe('FormHeader', () => {
  test('renders the title', async () => {
    await render(
      <FormHeader
        title="Racikan Baru"
        onCancel={jest.fn()}
        onSave={jest.fn()}
        isSaving={false}
      />
    );

    expect(screen.getByText('Racikan Baru')).toBeOnTheScreen();
  });

  test('calls onCancel when Cancel is pressed', async () => {
    const onCancel = jest.fn();
    await render(
      <FormHeader
        title="Racikan Baru"
        onCancel={onCancel}
        onSave={jest.fn()}
        isSaving={false}
      />
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Batal' }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test('calls onSave when Save is pressed', async () => {
    const onSave = jest.fn();
    await render(
      <FormHeader
        title="Racikan Baru"
        onCancel={jest.fn()}
        onSave={onSave}
        isSaving={false}
        saveLabel="Simpan Racikan"
      />
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Simpan Racikan' }));

    expect(onSave).toHaveBeenCalledTimes(1);
  });

  test('shows a spinner and disables Save while saving', async () => {
    const onSave = jest.fn();
    await render(
      <FormHeader
        title="Racikan Baru"
        onCancel={jest.fn()}
        onSave={onSave}
        isSaving
        saveLabel="Simpan Racikan"
      />
    );

    expect(screen.getByTestId('form-header-spinner')).toBeOnTheScreen();

    const saveButton = screen.getByRole('button', { name: 'Simpan Racikan' });
    expect(saveButton).toBeDisabled();

    await fireEvent.press(saveButton);
    expect(onSave).not.toHaveBeenCalled();
  });
});
