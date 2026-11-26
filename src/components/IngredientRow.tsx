import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, spacing, typography } from '@/constants/theme';
import type { Ingredient } from '@/types';

export interface IngredientRowProps {
  ingredient: Ingredient;
  isLast?: boolean;
}

export function IngredientRow({ ingredient, isLast = false }: IngredientRowProps) {
  return (
    <View style={[styles.row, !isLast && styles.rowBorder]}>
      <Text style={styles.name}>{ingredient.name}</Text>
      <Text style={styles.amount}>{ingredient.amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  name: {
    flex: 1,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
  amount: {
    fontFamily: fontFamilies.bodyBold,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.accentStrong,
  },
});

