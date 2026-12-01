import { expect, test } from 'vitest';
import { sayHello } from './script';

test('the script says Hello', () => {
  expect(sayHello()).toBe('Hello from tsx!');
});
