import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import type { GlossaryItem } from '@/types';

export interface GlossaryCardProps {
  item: GlossaryItem;
  onPress?: () => void;
}

export function GlossaryCard({ item, onPress }: GlossaryCardProps) {
  const content = (
    <>
      <View style={styles.header}>
        <Text style={styles.term}>{item.term}</Text>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </View>
      <Text style={styles.definition}>{item.definition}</Text>
    </>
  );

  if (!onPress) {
    return <View style={styles.card}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.term}, kategori ${item.category}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.sm,
    cursor: 'pointer',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  term: {
    flex: 1,
    fontFamily: typography.sectionHeader.fontFamily,
    fontSize: typography.sectionHeader.fontSize,
    lineHeight: typography.sectionHeader.lineHeight,
    color: colors.text,
  },
  categoryBadge: {
    flexShrink: 0,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
    color: colors.secondaryText,
  },
  definition: {
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
});
