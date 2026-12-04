import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import { getRecipeImage } from '@/data/recipeImages';
import type { Recipe } from '@/types';

export interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
  compact?: boolean;
}

export function RecipeCard({ recipe, onPress, compact = false }: RecipeCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${recipe.title}, kategori ${recipe.category}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={getRecipeImage(recipe)}
        style={[styles.thumbnail, compact && styles.thumbnailCompact]}
        contentFit="cover"
        accessibilityLabel={`Foto ${recipe.title}`}
        testID="recipe-card-image"
      />
      <View style={styles.content}>
        <Text style={styles.title}>{recipe.title}</Text>
        {recipe.flavorNotes.trim() ? (
          <Text style={styles.flavorNotes}>{recipe.flavorNotes}</Text>
        ) : null}
        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{recipe.specs.coffeeWeight}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{recipe.specs.totalVolume}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
    cursor: 'pointer',
  },
  thumbnail: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
  },
  thumbnailCompact: {
    width: 72,
    height: 72,
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
  },
  title: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: typography.cardTitle.fontSize,
    lineHeight: typography.cardTitle.lineHeight,
    color: colors.text,
  },
  flavorNotes: {
    fontFamily: typography.caption.fontFamily,
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
    color: colors.secondaryText,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  badge: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
    color: colors.accentStrong,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
});

