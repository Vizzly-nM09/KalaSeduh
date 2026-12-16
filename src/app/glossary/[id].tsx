import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Pencil, Trash2 } from 'lucide-react-native';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components';
import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import { GLOSSARY_DATA } from '@/data/glossary';
import { confirmDestructive, showError } from '@/lib/dialogs';
import { useAppData } from '@/providers/AppDataProvider';

export function generateStaticParams(): { id: string }[] {
  return GLOSSARY_DATA.map((item) => ({ id: item.id }));
}

export default function GlossaryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { glossary, isLoading, deleteGlossaryItem } = useAppData();

  const item = glossary.find((entry) => entry.id === id);

  const closeDetail = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/glossary');
    }
  };

  if (isLoading && !item) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            color={colors.accentStrong}
            accessibilityLabel="Memuat istilah"
            accessibilityRole="progressbar"
          />
        </View>
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.notFoundContainer}>
          <EmptyState
            icon="glossary"
            title="Istilah tidak ditemukan"
            description="Istilah yang kamu cari tidak tersedia di kamus."
            actionLabel="Kembali ke Kamus"
            onAction={closeDetail}
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleDelete = async () => {
    const confirmed = await confirmDestructive({
      title: 'Hapus istilah?',
      message: 'Tindakan ini tidak bisa dibatalkan.',
    });

    if (!confirmed) {
      return;
    }

    try {
      await deleteGlossaryItem(item.id);
      closeDetail();
    } catch (error) {
      showError(
        'Gagal menghapus',
        error instanceof Error ? error.message : 'Coba lagi.'
      );
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <Pressable
          onPress={closeDetail}
          accessibilityRole="button"
          accessibilityLabel="Kembali ke kamus"
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <ArrowLeft color={colors.primary} size={20} strokeWidth={2.2} />
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            onPress={() =>
              router.push({ pathname: '/glossary/form', params: { id: item.id } })
            }
            accessibilityRole="button"
            accessibilityLabel="Edit istilah"
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Pencil color={colors.primary} size={18} strokeWidth={2} />
          </Pressable>
          <Pressable
            onPress={handleDelete}
            accessibilityRole="button"
            accessibilityLabel="Hapus istilah"
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Trash2 color={colors.danger} size={18} strokeWidth={2} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heroIcon}>
          <BookOpen color={colors.accentStrong} size={30} strokeWidth={1.6} />
        </View>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>

        <Text style={styles.term}>{item.term}</Text>
        <Text style={styles.definition}>{item.definition}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  topBar: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  pressed: {
    opacity: 0.8,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
    color: colors.accentStrong,
  },
  term: {
    fontFamily: typography.detailTitle.fontFamily,
    fontSize: typography.detailTitle.fontSize,
    lineHeight: typography.detailTitle.lineHeight,
    color: colors.text,
  },
  definition: {
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
});
