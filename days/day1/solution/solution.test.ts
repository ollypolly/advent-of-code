import { expect, test } from 'vitest';
import { solution } from './solution';
import { input } from '../input';

const testInput = [10, 10, 9, 9, 9, 8, 8, 5, 3, 2, 1];

test('Finds the correct multiplication', () => {
  expect(solution(testInput)).toStrictEqual({ part1: 720, part2: 6 });
});

test('part1 and part2 real answers correct', () => {
  expect(solution(input)).toStrictEqual({ part1: 50516100, part2: 65444400 });
});
