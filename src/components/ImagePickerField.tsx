import { Image } from 'expo-image';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';

export interface ImagePickerFieldProps {
  image: ImageSourcePropType;
  hasCustomImage: boolean;
  isPicking: boolean;
  error?: string;
  onPick: () => void;
  onRemove: () => void;
}

export function ImagePickerField({
  image,
  hasCustomImage,
  isPicking,
  error,
  onPick,
  onRemove,
}: ImagePickerFieldProps) {
  const isWeb = Platform.OS === 'web';
  const reducedMotion = useReducedMotion();

  return (
    <View style={styles.container}>
      <Animated.View
        style={styles.previewFrame}
        entering={reducedMotion ? undefined : FadeIn.duration(200)}
        testID="image-picker-preview-frame"
      >
        <Image
          source={image}
          style={styles.preview}
          contentFit="cover"
          accessibilityLabel="Pratinjau foto minuman"
          testID="image-picker-preview"
        />
      </Animated.View>
      {isWeb ? (
        <View style={styles.note}>
          <Text style={styles.noteText}>Upload foto tersedia di aplikasi mobile.</Text>
        </View>
      ) : (
        <View style={styles.actions}>
          <Pressable
            onPress={onPick}
            disabled={isPicking}
            accessibilityRole="button"
            accessibilityLabel={hasCustomImage ? 'Ganti Foto' : 'Pilih Foto'}
            accessibilityState={{ disabled: isPicking, busy: isPicking }}
            style={({ pressed }) => [
              styles.button,
              pressed && !isPicking && styles.pressed,
              isPicking && styles.disabled,
            ]}
          >
            {isPicking ? (
              <ActivityIndicator
                size="small"
                color={colors.accentStrong}
                testID="image-picker-spinner"
              />
            ) : (
              <Text style={styles.buttonLabel}>
                {hasCustomImage ? 'Ganti Foto' : 'Pilih Foto'}
              </Text>
            )}
          </Pressable>
          {hasCustomImage ? (
            <Pressable
              onPress={onRemove}
              disabled={isPicking}
              accessibilityRole="button"
              accessibilityLabel="Hapus Foto"
              accessibilityState={{ disabled: isPicking }}
              style={({ pressed }) => [
                styles.button,
                pressed && !isPicking && styles.pressed,
                isPicking && styles.disabled,
              ]}
            >
              <Text style={styles.removeLabel}>Hapus Foto</Text>
            </Pressable>
          ) : null}
        </View>
      )}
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
    gap: spacing.sm,
  },
  previewFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    cursor: 'pointer',
  },
  buttonLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.accentStrong,
  },
  removeLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.danger,
  },
  note: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.md,
  },
  noteText: {
    fontFamily: typography.subtitle.fontFamily,
    fontSize: typography.subtitle.fontSize,
    lineHeight: typography.subtitle.lineHeight,
    color: colors.secondaryText,
  },
  error: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
    color: colors.danger,
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.6,
  },
});
