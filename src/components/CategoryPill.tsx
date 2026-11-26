import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';

export interface CategoryPillProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function CategoryPill({ label, selected, onPress }: CategoryPillProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.pill,
        selected ? styles.pillSelected : styles.pillDefault,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, selected ? styles.labelSelected : styles.labelDefault]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.full,
    cursor: 'pointer',
  },
  pillDefault: {
    backgroundColor: colors.surfaceSecondary,
  },
  pillSelected: {
    backgroundColor: colors.accentStrong,
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.caption.fontSize,
  },
  labelDefault: {
    color: colors.secondaryText,
  },
  labelSelected: {
    color: colors.onAccent,
  },
  pressed: {
    opacity: 0.82,
  },
});

