import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, spacing, typography } from '@/constants/theme';

export interface FormHeaderProps {
  title: string;
  onCancel: () => void;
  onSave: () => void;
  isSaving: boolean;
  saveLabel?: string;
}

export function FormHeader({
  title,
  onCancel,
  onSave,
  isSaving,
  saveLabel = 'Simpan',
}: FormHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onCancel}
        disabled={isSaving}
        accessibilityRole="button"
        accessibilityLabel="Batal"
        accessibilityState={{ disabled: isSaving }}
        style={({ pressed }) => [
          styles.action,
          pressed && !isSaving && styles.pressed,
          isSaving && styles.disabled,
        ]}
      >
        <Text style={styles.cancelText}>Batal</Text>
      </Pressable>
      <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
        {title}
      </Text>
      <Pressable
        onPress={onSave}
        disabled={isSaving}
        accessibilityRole="button"
        accessibilityLabel={saveLabel}
        accessibilityState={{ disabled: isSaving, busy: isSaving }}
        style={({ pressed }) => [
          styles.action,
          pressed && !isSaving && styles.pressed,
          isSaving && styles.disabled,
        ]}
      >
        {isSaving ? (
          <ActivityIndicator size="small" color={colors.accentStrong} />
        ) : (
          <Text style={styles.saveText}>{saveLabel}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  action: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    cursor: 'pointer',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: typography.cardTitle.fontSize,
    lineHeight: typography.cardTitle.lineHeight,
    color: colors.text,
  },
  cancelText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.bodyText,
  },
  saveText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.accentStrong,
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.6,
  },
});
