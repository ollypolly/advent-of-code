import { expect, test } from 'vitest';
import { solution } from './solution';

const testInput = [10, 10, 9, 9, 9, 8, 8, 5, 3, 2, 1];

test('Finds the correct multiplication', () => {
  expect(solution(testInput)).toStrictEqual({ part1: 720, part2: 6 });
});
