import { NumberInput, OccMap } from './types';

const multiplyArr = (numbers: NumberInput) =>
  numbers.reduce((acc, val) => acc * val, 1);

const calculateAndSortCounts = (numbers: NumberInput) => {
  const countMap: OccMap = new Map();
  numbers.forEach((n) => countMap.set(n, (countMap.get(n) ?? 0) + 1));

  return new Map(
    [...countMap].toSorted(
      ([numA, countA], [numB, countB]) => countB - countA || numB - numA,
    ),
  );
};

export const solution = (numbers: NumberInput) => {
  const occMap = calculateAndSortCounts(numbers);

  const highestCounts = occMap.keys().take(3).toArray();
  const lowestCounts = [...occMap.keys()].slice(-3);

  return {
    part1: multiplyArr(highestCounts),
    part2: multiplyArr(lowestCounts),
  };
};
