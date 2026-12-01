import { input } from '../input';

type OccMap = Map<number, number>;
type NumberInput = number[];

const findOccurrences = (numbers: NumberInput) => {
  const occMap = new Map();
  numbers.forEach((n) => occMap.set(n, (occMap.get(n) ?? 0) + 1));

  return new Map(Array.from(occMap).sort((a, b) => b[1] - a[1]));
};

const findHighestOccurrences = (occMap: OccMap) =>
  new Map(Array.from(occMap).slice(0, 3));

const findLowestOccurrences = (occMap: OccMap) =>
  new Map(Array.from(occMap).reverse().slice(0, 3));

const multiplyMapVals = (occMap: OccMap) =>
  Array.from(occMap.keys()).reduce((acc, val) => acc * val);

export const solution = (numbers: NumberInput) => {
  const occMap = findOccurrences(numbers);

  const highestOcc = findHighestOccurrences(occMap);
  const lowestOcc = findLowestOccurrences(occMap);

  return {
    part1: multiplyMapVals(highestOcc),
    part2: multiplyMapVals(lowestOcc),
  };
};

console.log(solution(input));
