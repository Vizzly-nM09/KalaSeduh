import { Plus, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/constants/theme';
import type { Ingredient } from '@/types';

export interface IngredientEditorProps {
  ingredients: Ingredient[];
  onChange: (ingredients: Ingredient[]) => void;
  error?: string;
}

interface IngredientEditorRowProps {
  ingredient: Ingredient;
  index: number;
  onChangeName: (index: number, name: string) => void;
  onChangeAmount: (index: number, amount: string) => void;
  onRemove: (index: number) => void;
}

function IngredientEditorRow({
  ingredient,
  index,
  onChangeName,
  onChangeAmount,
  onRemove,
}: IngredientEditorRowProps) {
  const [focusedField, setFocusedField] = useState<'name' | 'amount' | null>(null);
  const position = index + 1;

  return (
    <View style={styles.row}>
      <TextInput
        value={ingredient.name}
        onChangeText={(value) => onChangeName(index, value)}
        placeholder="Nama bahan"
        placeholderTextColor={colors.tabInactive}
        accessibilityLabel={`Nama bahan ${position}`}
        selectionColor={colors.accentStrong}
        onFocus={() => setFocusedField('name')}
        onBlur={() => setFocusedField(null)}
        style={[
          styles.input,
          styles.nameInput,
          focusedField === 'name' && styles.inputFocused,
        ]}
      />
      <TextInput
        value={ingredient.amount}
        onChangeText={(value) => onChangeAmount(index, value)}
        placeholder="Takaran"
        placeholderTextColor={colors.tabInactive}
        accessibilityLabel={`Takaran bahan ${position}`}
        selectionColor={colors.accentStrong}
        onFocus={() => setFocusedField('amount')}
        onBlur={() => setFocusedField(null)}
        style={[
          styles.input,
          styles.amountInput,
          focusedField === 'amount' && styles.inputFocused,
        ]}
      />
      <Pressable
        onPress={() => onRemove(index)}
        accessibilityRole="button"
        accessibilityLabel={`Hapus bahan ${position}`}
        style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}
      >
        <X color={colors.secondaryText} size={18} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

export function IngredientEditor({
  ingredients,
  onChange,
  error,
}: IngredientEditorProps) {
  const handleChangeName = (index: number, name: string) => {
    onChange(
      ingredients.map((ingredient, currentIndex) =>
        currentIndex === index ? { ...ingredient, name } : ingredient
      )
    );
  };

  const handleChangeAmount = (index: number, amount: string) => {
    onChange(
      ingredients.map((ingredient, currentIndex) =>
        currentIndex === index ? { ...ingredient, amount } : ingredient
      )
    );
  };

  const handleRemove = (index: number) => {
    onChange(ingredients.filter((_, currentIndex) => currentIndex !== index));
  };

  const handleAdd = () => {
    onChange([...ingredients, { name: '', amount: '' }]);
  };

  return (
    <View style={styles.container}>
      {ingredients.map((ingredient, index) => (
        <IngredientEditorRow
          key={index}
          ingredient={ingredient}
          index={index}
          onChangeName={handleChangeName}
          onChangeAmount={handleChangeAmount}
          onRemove={handleRemove}
        />
      ))}
      <Pressable
        onPress={handleAdd}
        accessibilityRole="button"
        accessibilityLabel="Tambah Bahan"
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
      >
        <Plus color={colors.accentStrong} size={18} strokeWidth={2} />
        <Text style={styles.addLabel}>Tambah Bahan</Text>
      </Pressable>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    minWidth: 0,
    minHeight: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: typography.body.fontSize,
  },
  nameInput: {
    flex: 2,
  },
  amountInput: {
    flex: 1,
  },
  inputFocused: {
    borderColor: colors.accent,
  },
  removeButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    cursor: 'pointer',
  },
  addButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    cursor: 'pointer',
  },
  addLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: typography.body.fontSize,
    color: colors.accentStrong,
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
});
