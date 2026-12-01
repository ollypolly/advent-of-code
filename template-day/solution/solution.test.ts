import { expect, test } from 'vitest';
import { solution } from './solution';
import { Input, Result } from './types';

const expectSolution = (input: Input, result: Result) =>
  expect(solution(input)).toStrictEqual(result);

test('example test', () => {
  const testInput = 'hello world';
  expectSolution(testInput, 'replace me');
});
