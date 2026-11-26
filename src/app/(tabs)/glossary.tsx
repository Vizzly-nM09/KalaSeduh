import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryPill, EmptyState, GlossaryCard, SearchInput } from '@/components';
import { colors, spacing, typography } from '@/constants/theme';
import { GLOSSARY_CATEGORIES, GLOSSARY_DATA } from '@/data/glossary';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { GlossaryCategory } from '@/types';

function ListSeparator() {
  return <View style={styles.separator} />;
}

export default function GlossaryScreen() {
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

    return GLOSSARY_DATA.filter((item) => {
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
  }, [searchQuery, selectedCategory]);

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
          <View style={cardWidth ? { width: cardWidth } : undefined}>
            <GlossaryCard item={item} />
          </View>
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
          <EmptyState
            icon="glossary"
            title="Istilah tidak ditemukan"
            description="Coba kata kunci lain atau ubah filter kategori."
            actionLabel="Reset Pencarian"
            onAction={handleResetFilters}
          />
        }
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
    paddingBottom: spacing.xxxl,
  },
  emptyListContent: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: spacing.md,
  },
});
