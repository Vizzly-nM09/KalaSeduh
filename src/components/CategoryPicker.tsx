import { StyleSheet, Text, View } from 'react-native';

import { CategoryPill } from '@/components/CategoryPill';
import { colors, fontFamilies, spacing, typography } from '@/constants/theme';

export interface CategoryPickerProps {
  label: string;
  categories: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function CategoryPicker({
  label,
  categories,
  value,
  onChange,
  error,
}: CategoryPickerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pills}>
        {categories.map((category) => (
          <CategoryPill
            key={category}
            label={category}
            selected={category === value}
            onPress={() => onChange(category)}
          />
        ))}
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  error: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
    color: colors.danger,
  },
});
