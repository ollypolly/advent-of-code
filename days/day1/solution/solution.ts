import { Input, Counts } from './types';

const multiply = (numbers: readonly number[]) =>
  numbers.reduce((acc, val) => acc * val, 1);

const calculateAndSortCounts = (numbers: Input) => {
  const counts: Counts = new Map();
  numbers.forEach((n) => counts.set(n, (counts.get(n) ?? 0) + 1));

  return new Map(
    counts
      .entries()
      .toArray()
      .sort(([numA, countA], [numB, countB]) => countB - countA || numB - numA),
  );
};

export const solution = (input: Input) => {
  const counts = calculateAndSortCounts(input);

  const mostFreq = counts.keys().take(3).toArray();
  const leastFreq = counts.keys().toArray().slice(-3);

  return {
    part1: multiply(mostFreq),
    part2: multiply(leastFreq),
  };
};
