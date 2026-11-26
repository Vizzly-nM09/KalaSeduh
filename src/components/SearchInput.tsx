import { Search, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';

export interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  accessibilityLabel?: string;
}

export function SearchInput({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
}: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, isFocused && styles.containerFocused]}>
      <Search color={colors.secondaryText} size={18} strokeWidth={1.8} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.tabInactive}
        accessibilityLabel={accessibilityLabel ?? placeholder}
        selectionColor={colors.accentStrong}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={styles.input}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
          hitSlop={4}
          style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
        >
          <X color={colors.secondaryText} size={16} strokeWidth={2} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.md,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    gap: spacing.sm,
  },
  containerFocused: {
    borderColor: colors.accent,
  },
  input: {
    flex: 1,
    minHeight: 46,
    color: colors.text,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: typography.body.fontSize,
    paddingVertical: spacing.sm,
  },
  clearButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    cursor: 'pointer',
  },
  pressed: {
    opacity: 0.7,
  },
});

