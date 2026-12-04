import * as ImagePicker from 'expo-image-picker';

import {
  copyRecipeImage,
  deleteRecipeImage,
  pickRecipeImage,
} from '@/storage/imageStorage';

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));

jest.mock('expo-file-system', () => {
  const create = jest.fn();
  const copy = jest.fn();
  const remove = jest.fn();

  class Directory {
    uri: string;
    exists = false;

    constructor(...parts: Array<string | { uri: string }>) {
      this.uri = parts
        .map((part) => (typeof part === 'string' ? part : part.uri))
        .join('/');
    }

    create = create;
  }

  class File {
    uri: string;
    exists = true;

    constructor(...parts: Array<string | { uri: string }>) {
      this.uri = parts
        .map((part) => (typeof part === 'string' ? part : part.uri))
        .join('/');
    }

    copy = copy;
    delete = remove;
  }

  return {
    Directory,
    File,
    Paths: { document: { uri: 'file:///documents' } },
    __mocks: { create, copy, remove },
  };
});

const imagePicker = ImagePicker as jest.Mocked<typeof ImagePicker>;
const fileSystem = jest.requireMock('expo-file-system') as {
  __mocks: { create: jest.Mock; copy: jest.Mock; remove: jest.Mock };
};

beforeEach(() => {
  jest.clearAllMocks();
});

test('returns denied when permission is not granted', async () => {
  imagePicker.requestMediaLibraryPermissionsAsync.mockResolvedValue({
    granted: false,
  } as never);

  await expect(pickRecipeImage()).resolves.toEqual({ status: 'denied' });
  expect(imagePicker.launchImageLibraryAsync).not.toHaveBeenCalled();
});

test('returns cancelled when the picker is cancelled', async () => {
  imagePicker.requestMediaLibraryPermissionsAsync.mockResolvedValue({
    granted: true,
  } as never);
  imagePicker.launchImageLibraryAsync.mockResolvedValue({
    canceled: true,
    assets: null,
  } as never);

  await expect(pickRecipeImage()).resolves.toEqual({ status: 'cancelled' });
});

test('returns the picked asset URI', async () => {
  imagePicker.requestMediaLibraryPermissionsAsync.mockResolvedValue({
    granted: true,
  } as never);
  imagePicker.launchImageLibraryAsync.mockResolvedValue({
    canceled: false,
    assets: [{ uri: 'file:///picked.jpg' }],
  } as never);

  await expect(pickRecipeImage()).resolves.toEqual({
    status: 'picked',
    uri: 'file:///picked.jpg',
  });
});

test('copies the image into the recipe image directory', async () => {
  const uri = await copyRecipeImage('file:///picked.png', 'rec-123');

  expect(fileSystem.__mocks.create).toHaveBeenCalledWith({
    intermediates: true,
    idempotent: true,
  });
  expect(fileSystem.__mocks.copy).toHaveBeenCalled();
  expect(uri).toContain('rec-123');
  expect(uri.endsWith('.png')).toBe(true);
});

test('does nothing when deleting an undefined image', async () => {
  await deleteRecipeImage(undefined);

  expect(fileSystem.__mocks.remove).not.toHaveBeenCalled();
});

test('deletes an existing image file', async () => {
  await deleteRecipeImage('file:///existing.jpg');

  expect(fileSystem.__mocks.remove).toHaveBeenCalled();
});
