import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOut,
  LinearTransition,
  useReducedMotion,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddFab, CategoryPill, EmptyState, GlossaryCard, SearchInput } from '@/components';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { GLOSSARY_CATEGORIES } from '@/data/glossary';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppData } from '@/providers/AppDataProvider';
import type { GlossaryCategory } from '@/types';

function ListSeparator() {
  return <View style={styles.separator} />;
}

export default function GlossaryScreen() {
  const router = useRouter();
  const { glossary, loadError } = useAppData();
  const reducedMotion = useReducedMotion();
  const {
    columns,
    horizontalPadding,
    maxContentWidth,
    cardWidth,
    isTabletOrMedium,
    isDesktop,
    pageTitleSize,
    pageTitleLineHeight,
  } = useResponsiveLayout();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory>('Semua');

  const filteredGlossary = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return glossary.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        item.term.toLowerCase().includes(query) ||
        item.definition.toLowerCase().includes(query)
      );
    });
  }, [glossary, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  };

  const showWrappedCategories = isTabletOrMedium || isDesktop;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View
        style={[
          styles.controlsSection,
          { maxWidth: maxContentWidth, paddingHorizontal: horizontalPadding },
        ]}
      >
        {loadError ? (
          <View
            style={styles.errorBanner}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
          >
            <Text style={styles.errorText}>
              Sebagian data lokal tidak bisa dimuat. Data yang gagal dimuat memakai data
              bawaan dan tidak bisa diubah.
            </Text>
          </View>
        ) : null}

        <View style={styles.header}>
          <Text
            style={[
              styles.title,
              { fontSize: pageTitleSize, lineHeight: pageTitleLineHeight },
            ]}
          >
            Kamus & Panduan
          </Text>
          <Text style={styles.subtitle}>Referensi istilah seduh & takaran dasar</Text>
        </View>

        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Cari istilah (cth: Ristretto, Fine, 1:15)..."
          accessibilityLabel="Cari istilah kamus kopi"
        />

        {showWrappedCategories ? (
          <View style={styles.wrappedCategoryList}>
            {GLOSSARY_CATEGORIES.map((category) => (
              <CategoryPill
                key={category}
                label={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            keyboardShouldPersistTaps="handled"
          >
            {GLOSSARY_CATEGORIES.map((category) => (
              <CategoryPill
                key={category}
                label={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </ScrollView>
        )}
      </View>

      <FlatList
        key={`glossary-${columns}`}
        data={filteredGlossary}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
        renderItem={({ item }) => (
          <Animated.View
            style={cardWidth ? { width: cardWidth } : undefined}
            entering={reducedMotion ? undefined : FadeInDown.duration(220)}
            exiting={reducedMotion ? undefined : FadeOut.duration(160)}
            layout={reducedMotion ? undefined : LinearTransition.duration(220)}
          >
            <GlossaryCard
              item={item}
              onPress={() =>
                router.push({ pathname: '/glossary/[id]', params: { id: item.id } })
              }
            />
          </Animated.View>
        )}
        contentContainerStyle={[
          filteredGlossary.length === 0 ? styles.emptyListContent : styles.listContent,
          { maxWidth: maxContentWidth, paddingHorizontal: horizontalPadding },
        ]}
        ItemSeparatorComponent={ListSeparator}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          glossary.length === 0 ? (
            <EmptyState
              icon="glossary"
              title="Belum ada istilah"
              description="Tambahkan istilah kopi pertamamu."
              actionLabel="Tambah Istilah"
              onAction={() => router.push('/glossary/form')}
            />
          ) : (
            <EmptyState
              icon="glossary"
              title="Istilah tidak ditemukan"
              description="Coba kata kunci lain atau ubah filter kategori."
              actionLabel="Reset Pencarian"
              onAction={handleResetFilters}
            />
          )
        }
      />

      <AddFab
        accessibilityLabel="Tambah istilah"
        onPress={() => router.push('/glossary/form')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  controlsSection: {
    width: '100%',
    alignSelf: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.lg,
  },
  errorBanner: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  errorText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: colors.danger,
  },
  header: {
    gap: spacing.xs,
  },
  title: {
    fontFamily: typography.pageTitle.fontFamily,
    color: colors.text,
  },
  subtitle: {
    fontFamily: typography.subtitle.fontFamily,
    fontSize: typography.subtitle.fontSize,
    lineHeight: typography.subtitle.lineHeight,
    color: colors.secondaryText,
  },
  categoryList: {
    gap: spacing.sm,
  },
  wrappedCategoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  columnWrapper: {
    gap: spacing.md,
  },
  listContent: {
    width: '100%',
    alignSelf: 'center',
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxxl + 64,
  },
  emptyListContent: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingBottom: spacing.xxxl + 64,
  },
  separator: {
    height: spacing.md,
  },
});
