import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { colors, radius, spacing } from '@/constants/theme';

export interface AddFabProps {
  onPress: () => void;
  accessibilityLabel: string;
}

export function AddFab({ onPress, accessibilityLabel }: AddFabProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Animated.View
      style={styles.container}
      entering={reducedMotion ? undefined : FadeInDown.delay(120).duration(220)}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Plus color={colors.onAccent} size={26} strokeWidth={2.2} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.accentStrong,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    cursor: 'pointer',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
});
