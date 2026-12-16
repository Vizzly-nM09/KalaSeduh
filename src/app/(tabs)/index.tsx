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

import { AddFab, CategoryPill, EmptyState, RecipeCard, SearchInput } from '@/components';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { RECIPE_CATEGORIES } from '@/data/recipes';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppData } from '@/providers/AppDataProvider';
import type { Recipe, RecipeCategory } from '@/types';

function ListSeparator() {
  return <View style={styles.separator} />;
}

export default function RecipesScreen() {
  const router = useRouter();
  const { recipes, loadError } = useAppData();
  const reducedMotion = useReducedMotion();
  const {
    columns,
    horizontalPadding,
    maxContentWidth,
    cardWidth,
    isCompactPhone,
    isTabletOrMedium,
    isDesktop,
    pageTitleSize,
    pageTitleLineHeight,
  } = useResponsiveLayout();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>('Semua');

  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesCategory =
        selectedCategory === 'Semua' || recipe.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const matchesTitle = recipe.title.toLowerCase().includes(query);
      const matchesNotes = recipe.flavorNotes.toLowerCase().includes(query);
      const matchesDescription = recipe.description.toLowerCase().includes(query);
      const matchesIngredients = recipe.ingredients.some((ingredient) =>
        ingredient.name.toLowerCase().includes(query)
      );

      return matchesTitle || matchesNotes || matchesDescription || matchesIngredients;
    });
  }, [recipes, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  };

  const handleOpenRecipe = (recipe: Recipe) => {
    router.push({
      pathname: '/recipe/[id]',
      params: { id: recipe.id },
    });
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
          <Text style={styles.greeting}>Mau meracik apa hari ini?</Text>
          <Text
            style={[
              styles.title,
              { fontSize: pageTitleSize, lineHeight: pageTitleLineHeight },
            ]}
          >
            KalaSeduh
          </Text>
        </View>

        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Cari nama racikan atau bahan..."
          accessibilityLabel="Cari racikan kopi"
        />

        {showWrappedCategories ? (
          <View style={styles.wrappedCategoryList}>
            {RECIPE_CATEGORIES.map((category) => (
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
            {RECIPE_CATEGORIES.map((category) => (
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
        key={`recipes-${columns}`}
        data={filteredRecipes}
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
            <RecipeCard
              recipe={item}
              compact={isCompactPhone}
              onPress={() => handleOpenRecipe(item)}
            />
          </Animated.View>
        )}
        contentContainerStyle={[
          filteredRecipes.length === 0 ? styles.emptyListContent : styles.listContent,
          { maxWidth: maxContentWidth, paddingHorizontal: horizontalPadding },
        ]}
        ItemSeparatorComponent={ListSeparator}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          recipes.length === 0 ? (
            <EmptyState
              icon="recipe"
              title="Belum ada racikan"
              description="Tambahkan racikan kopi pertamamu."
              actionLabel="Tambah Racikan"
              onAction={() => router.push('/recipe/form')}
            />
          ) : (
            <EmptyState
              icon="recipe"
              title="Racikan tidak ditemukan"
              description="Coba kata kunci lain atau ubah filter kategori."
              actionLabel="Reset Pencarian"
              onAction={handleResetFilters}
            />
          )
        }
      />

      <AddFab
        accessibilityLabel="Tambah racikan"
        onPress={() => router.push('/recipe/form')}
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
  greeting: {
    fontFamily: typography.subtitle.fontFamily,
    fontSize: typography.subtitle.fontSize,
    lineHeight: typography.subtitle.lineHeight,
    color: colors.secondaryText,
  },
  title: {
    fontFamily: typography.pageTitle.fontFamily,
    color: colors.text,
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
