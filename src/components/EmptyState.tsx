import { BookOpen, Coffee } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: 'recipe' | 'glossary';
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon = 'recipe',
}: EmptyStateProps) {
  const IconComponent = icon === 'glossary' ? BookOpen : Coffee;

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <IconComponent color={colors.secondaryText} size={26} strokeWidth={1.6} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xxxl,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.sectionHeader.fontSize,
    lineHeight: typography.sectionHeader.lineHeight,
    color: colors.text,
    textAlign: 'center',
  },
  description: {
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.secondaryText,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  actionButton: {
    minHeight: 44,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    marginTop: spacing.lg,
    cursor: 'pointer',
  },
  actionText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.accentStrong,
  },
  pressed: {
    opacity: 0.78,
  },
});
