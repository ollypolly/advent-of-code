import { input } from '../input';
import { NumberInput, OccMap } from './types';

const multiplyArr = (numbers: NumberInput) =>
  numbers.reduce((acc, val) => acc * val);

const calculateAndSortOccurrences = (numbers: NumberInput) => {
  const occMap: OccMap = new Map();
  numbers.forEach((n) => occMap.set(n, (occMap.get(n) ?? 0) + 1));

  return new Map([...occMap].toSorted(([, a], [, b]) => b - a));
};

export const solution = (numbers: NumberInput) => {
  const occMap = calculateAndSortOccurrences(numbers);

  const highestOcc = occMap.keys().take(3).toArray();
  const lowestOcc = [...occMap.keys()].slice(-3);

  return {
    part1: multiplyArr(highestOcc),
    part2: multiplyArr(lowestOcc),
  };
};
