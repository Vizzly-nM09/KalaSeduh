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

import { CategoryPicker } from '@/components/CategoryPicker';
import { FormField } from '@/components/FormField';
import { FormHeader } from '@/components/FormHeader';
import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import { confirmDestructive } from '@/lib/dialogs';
import { toGlossaryInput, validateGlossaryForm } from '@/lib/glossaryForm';
import type { GlossaryFormErrors, GlossaryFormValues } from '@/lib/glossaryForm';
import type { GlossaryCategoryValue } from '@/types';

export interface GlossaryFormProps {
  mode: 'create' | 'edit';
  initialValues: GlossaryFormValues;
  isSaving: boolean;
  onCancel: () => void;
  onSubmit: (values: GlossaryFormValues) => Promise<void>;
}

const CATEGORIES: readonly GlossaryCategoryValue[] = [
  'Istilah Seduh',
  'Ukuran Gilingan',
  'Konversi Takaran',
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

export function GlossaryForm({
  mode,
  initialValues,
  isSaving,
  onCancel,
  onSubmit,
}: GlossaryFormProps) {
  const [values, setValues] = useState<GlossaryFormValues>(initialValues);
  const [errors, setErrors] = useState<GlossaryFormErrors>({});
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [showValidationSummary, setShowValidationSummary] = useState(false);
  const isSavingRef = useRef(false);

  const updateValues = (patch: Partial<GlossaryFormValues>) => {
    setValues((current) => ({ ...current, ...patch }));
    setShowValidationSummary(false);
  };

  const handleSave = async () => {
    if (isSavingRef.current) {
      return;
    }

    const nextErrors = validateGlossaryForm(values);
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
      await onSubmit(toGlossaryInput(values));
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Gagal menyimpan istilah.');
    } finally {
      isSavingRef.current = false;
    }
  };

  const handleCancel = async () => {
    if (isSaving || isSavingRef.current) {
      return;
    }

    const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues);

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
        title={mode === 'create' ? 'Istilah Baru' : 'Ubah Istilah'}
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
        <Section title="Info Istilah">
          <FormField
            label="Istilah"
            value={values.term}
            onChangeText={(term) => updateValues({ term })}
            error={errors.term}
          />
          <FormField
            label="Definisi"
            value={values.definition}
            onChangeText={(definition) => updateValues({ definition })}
            multiline
            numberOfLines={6}
            error={errors.definition}
          />
          <CategoryPicker
            label="Kategori"
            categories={CATEGORIES}
            value={values.category}
            onChange={(category) =>
              updateValues({ category: category as GlossaryCategoryValue })
            }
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
