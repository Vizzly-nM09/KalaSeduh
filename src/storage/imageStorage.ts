import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

export type PickImageResult =
  | { status: 'picked'; uri: string }
  | { status: 'cancelled' }
  | { status: 'denied' };

export async function pickRecipeImage(): Promise<PickImageResult> {
  if (Platform.OS === 'web') {
    return { status: 'denied' };
  }

  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return { status: 'denied' };
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.8,
  });

  if (result.canceled || !result.assets[0]) {
    return { status: 'cancelled' };
  }

  return { status: 'picked', uri: result.assets[0].uri };
}

export async function copyRecipeImage(
  sourceUri: string,
  recipeId: string
): Promise<string> {
  const directory = new Directory(Paths.document, 'recipe-images');
  if (!directory.exists) {
    directory.create({ intermediates: true, idempotent: true });
  }

  const extension = sourceUri.split('.').pop()?.split('?')[0] || 'jpg';
  const destination = new File(directory, `${recipeId}-${Date.now()}.${extension}`);

  await new File(sourceUri).copy(destination);

  return destination.uri;
}

export async function deleteRecipeImage(uri?: string): Promise<void> {
  if (!uri) {
    return;
  }

  const file = new File(uri);
  if (file.exists) {
    file.delete();
  }
}
