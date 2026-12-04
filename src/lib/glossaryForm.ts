import type { GlossaryCategoryValue, GlossaryInput, GlossaryItem } from '@/types';

export interface GlossaryFormValues {
  term: string;
  definition: string;
  category: GlossaryCategoryValue;
}

export type GlossaryFormErrors = Partial<Record<'term' | 'definition', string>>;

export const DEFAULT_GLOSSARY_CATEGORY: GlossaryCategoryValue = 'Istilah Seduh';

export function createGlossaryFormValues(item?: GlossaryItem): GlossaryFormValues {
  return {
    term: item?.term ?? '',
    definition: item?.definition ?? '',
    category: item?.category ?? DEFAULT_GLOSSARY_CATEGORY,
  };
}

export function validateGlossaryForm(values: GlossaryFormValues): GlossaryFormErrors {
  const errors: GlossaryFormErrors = {};

  if (!values.term.trim()) {
    errors.term = 'Istilah wajib diisi.';
  }
  if (!values.definition.trim()) {
    errors.definition = 'Definisi wajib diisi.';
  }

  return errors;
}

export function toGlossaryInput(values: GlossaryFormValues): GlossaryInput {
  return {
    term: values.term.trim(),
    definition: values.definition.trim(),
    category: values.category,
  };
}
