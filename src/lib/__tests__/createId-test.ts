import { createId } from '@/lib/createId';

test('creates a prefixed id', () => {
  expect(createId('rec')).toMatch(/^rec-/);
  expect(createId('gls')).toMatch(/^gls-/);
});

test('creates different ids for consecutive calls', () => {
  expect(createId('rec')).not.toBe(createId('rec'));
});
