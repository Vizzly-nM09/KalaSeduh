import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState, RecipeForm } from '@/components';
import { colors, spacing } from '@/constants/theme';
import {
  getRecipeImage,
  RECIPE_IMAGES,
  RECIPE_PLACEHOLDER,
} from '@/data/recipeImages';
import { createId } from '@/lib/createId';
import { createRecipeFormValues, toRecipeInput } from '@/lib/recipeForm';
import type { RecipeFormValues } from '@/lib/recipeForm';
import { useAppData } from '@/providers/AppDataProvider';
import {
  copyRecipeImage,
  deleteRecipeImage,
  pickRecipeImage,
} from '@/storage/imageStorage';
import type { Recipe } from '@/types';

export default function RecipeFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { recipes, saveRecipe, isLoading } = useAppData();
  const [isSaving, setIsSaving] = useState(false);

  const recipe = id ? recipes.find((item) => item.id === id) : undefined;
  const isResolvingRecipe = Boolean(id) && isLoading;

  const closeForm = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleSubmit = async (
    values: RecipeFormValues,
    pendingImageUri: string | undefined,
    removeImage: boolean
  ) => {
    const recipeId = recipe?.id ?? createId('rec');
    setIsSaving(true);

    let newImageUri: string | undefined;

    try {
      if (pendingImageUri) {
        try {
          newImageUri = await copyRecipeImage(pendingImageUri, recipeId);
        } catch {
          throw new Error('Foto gagal disimpan.');
        }
      }

      const input = toRecipeInput(values);
      const next: Recipe = {
        ...input,
        id: recipeId,
        imageKey: recipe?.imageKey,
        imageUri: removeImage ? undefined : (newImageUri ?? recipe?.imageUri),
      };

      await saveRecipe(next);

      if (recipe?.imageUri && recipe.imageUri !== next.imageUri) {
        await deleteRecipeImage(recipe.imageUri).catch(() => {});
      }

      closeForm();
    } catch (error) {
      if (newImageUri) {
        await deleteRecipeImage(newImageUri).catch(() => {});
      }

      setIsSaving(false);
      throw error;
    }
  };

  if (isResolvingRecipe) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.centeredContainer}>
          <ActivityIndicator
            color={colors.accentStrong}
            accessibilityLabel="Memuat racikan"
          />
        </View>
      </SafeAreaView>
    );
  }

  if (id && !recipe) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.centeredContainer}>
          <EmptyState
            icon="recipe"
            title="Racikan tidak ditemukan"
            description="Racikan ini tidak tersedia atau sudah dihapus."
            actionLabel="Kembali"
            onAction={closeForm}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <RecipeForm
        mode={id ? 'edit' : 'create'}
        initialValues={createRecipeFormValues(recipe)}
        currentImage={recipe ? getRecipeImage(recipe) : RECIPE_PLACEHOLDER}
        fallbackImage={
          recipe?.imageKey ? RECIPE_IMAGES[recipe.imageKey] : RECIPE_PLACEHOLDER
        }
        hasCustomImage={Boolean(recipe?.imageUri)}
        isSaving={isSaving}
        onCancel={closeForm}
        onPickImage={pickRecipeImage}
        onSubmit={handleSubmit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
});
