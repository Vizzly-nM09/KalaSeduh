import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';

import { CategoryPicker } from '@/components/CategoryPicker';
import { FormField } from '@/components/FormField';
import { FormHeader } from '@/components/FormHeader';
import { ImagePickerField } from '@/components/ImagePickerField';
import { IngredientEditor } from '@/components/IngredientEditor';
import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import { confirmDestructive, showError, showMessage } from '@/lib/dialogs';
import { validateRecipeForm } from '@/lib/recipeForm';
import type { RecipeFormErrors, RecipeFormValues } from '@/lib/recipeForm';
import type { PickImageResult } from '@/storage/imageStorage';
import type { RecipeCategoryValue } from '@/types';

export interface RecipeFormProps {
  mode: 'create' | 'edit';
  initialValues: RecipeFormValues;
  currentImage: ImageSourcePropType;
  fallbackImage: ImageSourcePropType;
  hasCustomImage: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (
    values: RecipeFormValues,
    pendingImageUri: string | undefined,
    removeImage: boolean
  ) => Promise<void>;
  onPickImage: () => Promise<PickImageResult>;
}

const CATEGORIES: readonly RecipeCategoryValue[] = [
  'Espresso Based',
  'Manual Brew',
  'Kopi Susu',
  'Signature',
];

interface SectionProps {
  title: string;
  children: ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

export function RecipeForm({
  mode,
  initialValues,
  currentImage,
  fallbackImage,
  hasCustomImage,
  isSaving,
  onCancel,
  onSubmit,
  onPickImage,
}: RecipeFormProps) {
  const [values, setValues] = useState<RecipeFormValues>(initialValues);
  const [errors, setErrors] = useState<RecipeFormErrors>({});
  const [pendingImageUri, setPendingImageUri] = useState<string | undefined>(undefined);
  const [removeImage, setRemoveImage] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [showValidationSummary, setShowValidationSummary] = useState(false);
  const isSavingRef = useRef(false);

  const updateValues = (patch: Partial<RecipeFormValues>) => {
    setValues((current) => ({ ...current, ...patch }));
    setShowValidationSummary(false);
  };

  const previewImage: ImageSourcePropType = pendingImageUri
    ? { uri: pendingImageUri }
    : removeImage
      ? fallbackImage
      : currentImage;

  const showCustomImage = Boolean(pendingImageUri) || (hasCustomImage && !removeImage);

  const handlePick = async () => {
    setIsPicking(true);
    try {
      const result = await onPickImage();

      if (result.status === 'picked') {
        setPendingImageUri(result.uri);
        setRemoveImage(false);
      } else if (result.status === 'denied') {
        showMessage(
          'Izin foto diperlukan',
          'Aktifkan akses galeri untuk menambahkan foto.'
        );
      }
    } catch {
      showError('Gagal membuka galeri', 'Coba lagi.');
    } finally {
      setIsPicking(false);
    }
  };

  const handleRemove = () => {
    setPendingImageUri(undefined);
    setRemoveImage(hasCustomImage && !pendingImageUri);
  };

  const handleSave = async () => {
    if (isSavingRef.current) {
      return;
    }

    const nextErrors = validateRecipeForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitError(undefined);
      setShowValidationSummary(true);
      return;
    }

    setShowValidationSummary(false);
    setSubmitError(undefined);
    isSavingRef.current = true;

    try {
      await onSubmit(values, pendingImageUri, removeImage);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Gagal menyimpan racikan.');
    } finally {
      isSavingRef.current = false;
    }
  };

  const handleCancel = async () => {
    if (isSaving || isSavingRef.current) {
      return;
    }

    const isDirty =
      JSON.stringify(values) !== JSON.stringify(initialValues) ||
      Boolean(pendingImageUri) ||
      removeImage;

    if (!isDirty) {
      onCancel();
      return;
    }

    const confirmed = await confirmDestructive({
      title: 'Buang perubahan?',
      message: 'Perubahan yang belum disimpan akan hilang.',
      confirmLabel: 'Buang',
    });

    if (confirmed) {
      onCancel();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FormHeader
        title={mode === 'create' ? 'Racikan Baru' : 'Ubah Racikan'}
        onCancel={handleCancel}
        onSave={handleSave}
        isSaving={isSaving}
      />
      {showValidationSummary || submitError ? (
        <View
          style={styles.banner}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          <Text style={styles.bannerText}>
            {submitError ?? 'Periksa kembali isian yang ditandai.'}
          </Text>
        </View>
      ) : null}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Section title="Foto Minuman">
          <ImagePickerField
            image={previewImage}
            hasCustomImage={showCustomImage}
            isPicking={isPicking}
            onPick={handlePick}
            onRemove={handleRemove}
          />
        </Section>

        <Section title="Info Dasar">
          <FormField
            label="Judul"
            value={values.title}
            onChangeText={(title) => updateValues({ title })}
            error={errors.title}
          />
          <FormField
            label="Ringkasan"
            value={values.description}
            onChangeText={(description) => updateValues({ description })}
            error={errors.description}
          />
          <CategoryPicker
            label="Kategori"
            categories={CATEGORIES}
            value={values.category}
            onChange={(category) =>
              updateValues({ category: category as RecipeCategoryValue })
            }
          />
        </Section>

        <Section title="Spesifikasi">
          <FormField
            label="Kopi (gr)"
            value={values.coffee}
            onChangeText={(coffee) => updateValues({ coffee })}
            keyboardType="decimal-pad"
            error={errors.coffee}
          />
          <FormField
            label="Suhu"
            value={values.temperature}
            onChangeText={(temperature) => updateValues({ temperature })}
            error={errors.temperature}
          />
          <FormField
            label="Gilingan"
            value={values.grindSize}
            onChangeText={(grindSize) => updateValues({ grindSize })}
            error={errors.grindSize}
          />
          <FormField
            label="Takaran (ml)"
            value={values.totalVolume}
            onChangeText={(totalVolume) => updateValues({ totalVolume })}
            keyboardType="decimal-pad"
            error={errors.totalVolume}
          />
        </Section>

        <Section title="Profil Rasa">
          <FormField
            label="Profil Rasa (opsional)"
            value={values.flavorNotes}
            onChangeText={(flavorNotes) => updateValues({ flavorNotes })}
          />
        </Section>

        <Section title="Bahan">
          <IngredientEditor
            ingredients={values.ingredients}
            onChange={(ingredients) => updateValues({ ingredients })}
            error={errors.ingredients}
          />
        </Section>

        <Section title="Cara Meracik">
          <FormField
            label="Cara Meracik"
            value={values.stepsText}
            onChangeText={(stepsText) => updateValues({ stepsText })}
            placeholder="Satu langkah per baris"
            multiline
            numberOfLines={6}
            error={errors.steps}
          />
        </Section>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  section: {
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  sectionTitle: {
    fontFamily: typography.sectionHeader.fontFamily,
    fontSize: typography.sectionHeader.fontSize,
    lineHeight: typography.sectionHeader.lineHeight,
    color: colors.text,
  },
  banner: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
  },
  bannerText: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.danger,
  },
});
