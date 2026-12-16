import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react-native';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState, IngredientRow, StepItem } from '@/components';
import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import { getRecipeImage } from '@/data/recipeImages';
import { RECIPES_DATA } from '@/data/recipes';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { confirmDestructive, showError } from '@/lib/dialogs';
import { useAppData } from '@/providers/AppDataProvider';

export function generateStaticParams(): { id: string }[] {
  return RECIPES_DATA.map((recipe) => ({ id: recipe.id }));
}

export default function RecipeDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, heroHeight, horizontalPadding, isCompactPhone } = useResponsiveLayout();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { recipes, isLoading, deleteRecipe } = useAppData();

  const isSplitDetail = width >= 960;
  const detailMaxWidth = isSplitDetail ? 1080 : width >= 640 ? 760 : 720;

  const recipe = recipes.find((item) => item.id === id);

  const handleBack = () => {
    // Deep links and web refreshes have no history, so fall back to the list.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (isLoading && !recipe) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            color={colors.accentStrong}
            accessibilityLabel="Memuat racikan"
            accessibilityRole="progressbar"
          />
        </View>
      </SafeAreaView>
    );
  }

  if (!recipe) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.notFoundContainer}>
          <EmptyState
            icon="recipe"
            title="Racikan tidak ditemukan"
            description="Resep yang kamu cari tidak tersedia di daftar."
            actionLabel="Kembali ke Daftar"
            onAction={handleBack}
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleDelete = async () => {
    const confirmed = await confirmDestructive({
      title: 'Hapus racikan?',
      message: 'Tindakan ini tidak bisa dibatalkan.',
    });

    if (!confirmed) {
      return;
    }

    try {
      await deleteRecipe(recipe.id);
      handleBack();
    } catch (error) {
      showError(
        'Gagal menghapus',
        error instanceof Error ? error.message : 'Coba lagi.'
      );
    }
  };

  const heroBlock = (
    <View style={styles.heroContainer}>
      <Image
        source={getRecipeImage(recipe)}
        style={[
          styles.heroImage,
          { height: heroHeight },
          isSplitDetail && styles.heroImageRoundedAll,
        ]}
        contentFit="cover"
        accessibilityLabel={`Foto ${recipe.title}`}
      />
      <Pressable
        onPress={handleBack}
        accessibilityRole="button"
        accessibilityLabel="Kembali ke daftar racikan"
        style={({ pressed }) => [
          styles.backButton,
          {
            top: isSplitDetail ? spacing.lg : Math.max(insets.top + spacing.sm, spacing.xl),
            left: isSplitDetail ? spacing.lg : horizontalPadding,
          },
          pressed && styles.pressed,
        ]}
      >
        <ArrowLeft color={colors.primary} size={20} strokeWidth={2.2} />
      </Pressable>

      <View
        style={[
          styles.heroActions,
          {
            top: isSplitDetail ? spacing.lg : Math.max(insets.top + spacing.sm, spacing.xl),
            right: isSplitDetail ? spacing.lg : horizontalPadding,
          },
        ]}
      >
        <Pressable
          onPress={() =>
            router.push({ pathname: '/recipe/form', params: { id: recipe.id } })
          }
          accessibilityRole="button"
          accessibilityLabel="Edit racikan"
          style={({ pressed }) => [styles.heroActionButton, pressed && styles.pressed]}
        >
          <Pencil color={colors.primary} size={18} strokeWidth={2} />
        </Pressable>
        <Pressable
          onPress={handleDelete}
          accessibilityRole="button"
          accessibilityLabel="Hapus racikan"
          style={({ pressed }) => [styles.heroActionButton, pressed && styles.pressed]}
        >
          <Trash2 color={colors.danger} size={18} strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );

  const summaryBlock = (
    <View style={styles.summaryGroup}>
      <View style={styles.headerBlock}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>{recipe.category}</Text>
        </View>
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.description}>{recipe.description}</Text>
      </View>

      <View style={[styles.specBar, isCompactPhone && styles.specBarWrapped]}>
        <View style={[styles.specBox, isCompactPhone && styles.specBoxCompact]}>
          <Text style={styles.specValue}>{recipe.specs.coffeeWeight}</Text>
          <Text style={styles.specLabel}>Kopi</Text>
        </View>
        <View style={[styles.specBox, isCompactPhone && styles.specBoxCompact]}>
          <Text style={styles.specValue}>{recipe.specs.temperature}</Text>
          <Text style={styles.specLabel}>Suhu</Text>
        </View>
        <View style={[styles.specBox, isCompactPhone && styles.specBoxCompact]}>
          <Text style={styles.specValue}>{recipe.specs.grindSize}</Text>
          <Text style={styles.specLabel}>Gilingan</Text>
        </View>
      </View>
    </View>
  );

  const instructionsBlock = (
    <View style={styles.instructionsGroup}>
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Takaran & Bahan</Text>
          <Text style={styles.volumeLabel}>Total {recipe.specs.totalVolume}</Text>
        </View>
        {recipe.ingredients.length > 0 ? (
          <View style={styles.ingredientsCard}>
            {recipe.ingredients.map((ingredient, index) => (
              <IngredientRow
                key={`${ingredient.name}-${index}`}
                ingredient={ingredient}
                isLast={index === recipe.ingredients.length - 1}
              />
            ))}
          </View>
        ) : null}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cara Meracik</Text>
        <View style={styles.stepsList}>
          {recipe.steps.map((step, index) => (
            <StepItem key={index} stepNumber={index + 1} instruction={step} />
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={isSplitDetail ? ['top', 'bottom'] : ['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { maxWidth: detailMaxWidth }]}
      >
        {isSplitDetail ? (
          <View style={[styles.splitLayout, { paddingHorizontal: horizontalPadding }]}>
            <View style={styles.splitLeft}>
              {heroBlock}
              {summaryBlock}
            </View>
            <View style={styles.splitRight}>{instructionsBlock}</View>
          </View>
        ) : (
          <>
            {heroBlock}
            <View style={[styles.body, { paddingHorizontal: horizontalPadding }]}>
              {summaryBlock}
              {instructionsBlock}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    paddingBottom: spacing.xxxl + spacing.sm,
  },
  splitLayout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: spacing.xxl,
    gap: spacing.xxxl,
  },
  splitLeft: {
    flex: 5,
    minWidth: 0,
    gap: spacing.xl,
  },
  splitRight: {
    flex: 6,
    minWidth: 0,
  },
  heroContainer: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    backgroundColor: colors.surfaceSecondary,
  },
  heroImageRoundedAll: {
    borderRadius: radius.xl,
  },
  backButton: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.floatingSurface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  heroActions: {
    position: 'absolute',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  heroActionButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.floatingSurface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  pressed: {
    opacity: 0.8,
  },
  body: {
    paddingTop: spacing.xl,
    gap: spacing.xl,
  },
  summaryGroup: {
    gap: spacing.xl,
  },
  instructionsGroup: {
    gap: spacing.xl,
  },
  headerBlock: {
    gap: spacing.sm,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  categoryBadgeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
    color: colors.accentStrong,
  },
  title: {
    fontFamily: typography.detailTitle.fontFamily,
    fontSize: typography.detailTitle.fontSize,
    lineHeight: typography.detailTitle.lineHeight,
    color: colors.text,
  },
  description: {
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
  specBar: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  specBarWrapped: {
    flexWrap: 'wrap',
  },
  specBox: {
    flex: 1,
    minWidth: 88,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    gap: spacing.xs,
  },
  specBoxCompact: {
    flexGrow: 1,
    flexBasis: '46%',
  },
  specValue: {
    fontFamily: typography.specValue.fontFamily,
    fontSize: typography.specValue.fontSize,
    lineHeight: typography.specValue.lineHeight,
    color: colors.primary,
    textAlign: 'center',
  },
  specLabel: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: typography.caption.fontSize,
    color: colors.secondaryText,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  sectionTitle: {
    fontFamily: typography.sectionHeader.fontFamily,
    fontSize: typography.sectionHeader.fontSize,
    lineHeight: typography.sectionHeader.lineHeight,
    color: colors.text,
  },
  volumeLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
    color: colors.accentStrong,
  },
  ingredientsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
  },
  stepsList: {
    gap: spacing.md,
  },
});
