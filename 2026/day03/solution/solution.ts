import { RawInput } from "@aoc/harness";
import { AmountOfSquares, Coords, ForestMap, FourCoords } from "./types";

/**
 * 
1 Square
#...#
.....
.....
.....
#...#

2 Squares
#...#
.....
..#.#
.....
#.#.#

5 Squares
#.#.#
.....
#.#.#
.....
#.#.#

30 Squares
#####
#####
#####
#####
#####

coords - [1,1], [1,5], [5,1], [5,5] = square
coords of not a square [1,2], [1,3], [2,5], [2,4]
coords that include a square A1, E1, A5, E5, A3, B5, B7

isSquare when P3 = P1 + (P2-P1) + (P4-P1)
and (P2-P1)*(P4-P1) = 0

contains a square function?

*/
export const part1 = (forestMap: ForestMap): AmountOfSquares => {
  // return forestMap.split("").reduce((squares, current) => {}, 0);

  //   Could go through checking for ascending size squares -
  // e.g. start with top left [0,0], [0,1], [1,0], [1,1]
  // then move it along to the right
  // then down one and repeat calling isSquare -
  // we actually always know this frame is a square - so it wouldn't be needed - you just need to check do all four corners have trees
  // then increment the square size

  return 0;
};

export const extractTreeCoords = (ForestMap: ForestMap): Coords => {
  return [[1, 1]];
};

const isSquare = (coords: FourCoords) => {
  return false;
};

// Vector helpers
// Add
// Subtract
// Dot product

export const part2 = (_puzzleInput: RawInput) => {
  return "replace me";
};
