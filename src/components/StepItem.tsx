import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';

export interface StepItemProps {
  stepNumber: number;
  instruction: string;
}

export function StepItem({ stepNumber, instruction }: StepItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{stepNumber}</Text>
      </View>
      <Text style={styles.instruction}>{instruction}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  numberText: {
    fontFamily: fontFamilies.bodyBold,
    fontSize: typography.caption.fontSize,
    color: colors.onAccent,
  },
  instruction: {
    flex: 1,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
    color: colors.bodyText,
  },
});

