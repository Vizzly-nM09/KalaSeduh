import { RECIPES_DATA } from '@/data/recipes';
import {
  createRecipeFormValues,
  toRecipeInput,
  validateRecipeForm,
} from '@/lib/recipeForm';

test('creates form values from a recipe', () => {
  const values = createRecipeFormValues(RECIPES_DATA[0]);

  expect(values.coffee).toBe('18');
  expect(values.totalVolume).toBe('250');
  expect(values.stepsText).toContain('\n');
  expect(values.ingredients).toHaveLength(4);
});

test('creates empty defaults for a new recipe', () => {
  const values = createRecipeFormValues();

  expect(values.title).toBe('');
  expect(values.category).toBe('Espresso Based');
  expect(values.ingredients).toEqual([]);
});

test('rejects empty required fields', () => {
  const errors = validateRecipeForm(createRecipeFormValues());

  expect(errors.title).toBeDefined();
  expect(errors.description).toBeDefined();
  expect(errors.coffee).toBeDefined();
  expect(errors.temperature).toBeDefined();
  expect(errors.grindSize).toBeDefined();
  expect(errors.totalVolume).toBeDefined();
  expect(errors.steps).toBeDefined();
});

test('rejects non-positive coffee and volume', () => {
  const values = {
    ...createRecipeFormValues(RECIPES_DATA[0]),
    coffee: '0',
    totalVolume: '-1',
  };
  const errors = validateRecipeForm(values);

  expect(errors.coffee).toBeDefined();
  expect(errors.totalVolume).toBeDefined();
});

test('rejects a partial ingredient row', () => {
  const values = {
    ...createRecipeFormValues(RECIPES_DATA[0]),
    ingredients: [{ name: 'Susu', amount: '' }],
  };

  expect(validateRecipeForm(values).ingredients).toBeDefined();
});

test('builds a trimmed recipe input', () => {
  const values = {
    ...createRecipeFormValues(RECIPES_DATA[0]),
    title: '  Racikan Baru  ',
    coffee: '20',
    totalVolume: '300',
    stepsText: 'Langkah satu\n\nLangkah dua',
    ingredients: [
      { name: ' Espresso ', amount: ' 40 ml ' },
      { name: '', amount: '' },
    ],
  };
  const input = toRecipeInput(values);

  expect(input.title).toBe('Racikan Baru');
  expect(input.specs.coffeeWeight).toBe('20 gr');
  expect(input.specs.totalVolume).toBe('300 ml');
  expect(input.steps).toEqual(['Langkah satu', 'Langkah dua']);
  expect(input.ingredients).toEqual([{ name: 'Espresso', amount: '40 ml' }]);
});
