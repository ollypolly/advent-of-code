import { input } from '../input';

const findHighestOccurrences = (numbers: number[]) => {
  const occMap = new Map();

  numbers.forEach((n) => occMap.set(n, (occMap.get(n) ?? 0) + 1));

  return new Map(
    Array.from(occMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3),
  );
};

export const solution = (numbers: number[]) => {
  const highestOcc = findHighestOccurrences(numbers);

  return Array.from(highestOcc.keys()).reduce((acc, val) => acc * val);
};

console.log(solution(input));
