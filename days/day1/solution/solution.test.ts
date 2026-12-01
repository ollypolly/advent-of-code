import { expect, test } from 'vitest';
import { solution } from './solution';
import { input } from '../input';
import { Input } from './types';

type Result = ReturnType<typeof solution>;
const expectSolution = (input: Input, result: Result) =>
  expect(solution(input)).toStrictEqual(result);

test('multiplies most and least frequent', () => {
  const testInput = [10, 10, 9, 9, 9, 8, 8, 5, 3, 2, 1];
  expectSolution(testInput, { mostFreq: 720, leastFreq: 6 });
});

test('breaks tie counts by higher numbers', () => {
  const testInput = [7, 7, 10, 10, 9, 9, 9, 8, 8, 3, 5, 2, 1];
  expectSolution(testInput, { mostFreq: 720, leastFreq: 6 });
});

test('part1 and part2 real answers correct', () => {
  expectSolution(input, {
    mostFreq: 50516100,
    leastFreq: 65444400,
  });
});

test('small array size', () => {
  const testInput = [10, 9, 4, 2, 10];
  expectSolution(testInput, { mostFreq: 360, leastFreq: 72 });
});
