import { Input, Counts, Result } from './types';

const product = (numbers: readonly number[]) =>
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

export const solution = (input: Input): Result => {
  const counts = calculateAndSortCounts(input);

  const mostFreqProduct = product(counts.keys().take(3).toArray());
  const leastFreqProduct = product(counts.keys().toArray().slice(-3));

  return {
    mostFreqProduct,
    leastFreqProduct,
  };
};
