import {
  createGlossaryFormValues,
  toGlossaryInput,
  validateGlossaryForm,
} from '@/lib/glossaryForm';

test('creates defaults for a new term', () => {
  const values = createGlossaryFormValues();

  expect(values.term).toBe('');
  expect(values.definition).toBe('');
  expect(values.category).toBe('Istilah Seduh');
});

test('rejects empty required fields', () => {
  const errors = validateGlossaryForm(createGlossaryFormValues());

  expect(errors.term).toBeDefined();
  expect(errors.definition).toBeDefined();
});

test('trims values on save', () => {
  expect(
    toGlossaryInput({
      term: '  Blooming  ',
      definition: '  Tahap awal.  ',
      category: 'Istilah Seduh',
    })
  ).toEqual({
    term: 'Blooming',
    definition: 'Tahap awal.',
    category: 'Istilah Seduh',
  });
});
