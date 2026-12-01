import { input } from '../input';

type OccMap = Map<number, number>;
type NumberInput = number[];

const calculateOccurrences = (numbers: NumberInput) => {
  const occMap = new Map();
  numbers.forEach((n) => occMap.set(n, (occMap.get(n) ?? 0) + 1));

  return new Map(Array.from(occMap).sort((a, b) => b[1] - a[1]));
};

const selectHighestOccurrences = (occMap: OccMap) =>
  new Map(Array.from(occMap).slice(0, 3));

const selectLowestOccurrences = (occMap: OccMap) =>
  new Map(Array.from(occMap).reverse().slice(0, 3));

const multiplyMapVals = (occMap: OccMap) =>
  Array.from(occMap.keys()).reduce((acc, val) => acc * val);

export const solution = (numbers: NumberInput) => {
  const occMap = calculateOccurrences(numbers);

  const highestOcc = selectHighestOccurrences(occMap);
  const lowestOcc = selectLowestOccurrences(occMap);

  return {
    part1: multiplyMapVals(highestOcc),
    part2: multiplyMapVals(lowestOcc),
  };
};

console.log(solution(input));
