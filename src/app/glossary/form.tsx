import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState, GlossaryForm } from '@/components';
import { colors, spacing } from '@/constants/theme';
import { createId } from '@/lib/createId';
import { createGlossaryFormValues, toGlossaryInput } from '@/lib/glossaryForm';
import type { GlossaryFormValues } from '@/lib/glossaryForm';
import { useAppData } from '@/providers/AppDataProvider';
import type { GlossaryItem } from '@/types';

export default function GlossaryFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { glossary, saveGlossaryItem, isLoading } = useAppData();
  const [isSaving, setIsSaving] = useState(false);

  const item = id ? glossary.find((entry) => entry.id === id) : undefined;

  const closeForm = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/glossary');
    }
  };

  const handleSubmit = async (values: GlossaryFormValues) => {
    setIsSaving(true);

    try {
      const next: GlossaryItem = {
        ...toGlossaryInput(values),
        id: item?.id ?? createId('gls'),
      };

      await saveGlossaryItem(next);
      closeForm();
    } catch (error) {
      setIsSaving(false);
      throw error;
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.centeredContainer}>
          <ActivityIndicator
            color={colors.accentStrong}
            accessible
            accessibilityLabel="Memuat istilah"
            accessibilityRole="progressbar"
          />
        </View>
      </SafeAreaView>
    );
  }

  if (id && !item) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.centeredContainer}>
          <EmptyState
            icon="glossary"
            title="Istilah tidak ditemukan"
            description="Istilah ini tidak tersedia atau sudah dihapus."
            actionLabel="Kembali"
            onAction={closeForm}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <GlossaryForm
        mode={id ? 'edit' : 'create'}
        initialValues={createGlossaryFormValues(item)}
        isSaving={isSaving}
        onCancel={closeForm}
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
