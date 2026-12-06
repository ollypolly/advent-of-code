import { test } from "vitest";
import { part1, part2 } from "./solution";
import { makeExpectPart } from "@aoc/harness/test";
import { formatInput } from "./puzzle-input";

const expectPart1 = makeExpectPart(part1);
const expectPart2 = makeExpectPart(part2);

test("1 square", () => {
  const testInput = formatInput(`#...#
.....
.....
.....
#...#`);

  expectPart1(testInput, 1);
});

test("2 square", () => {
  const testInput = formatInput(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`);

  expectPart1(testInput, 2);
});

test("5 square", () => {
  const testInput = formatInput(`#.#.#
.....
#.#.#
.....
#.#.#`);

  expectPart1(testInput, 5);
});

test("30 square", () => {
  const testInput = formatInput(`#####
#####
#####
#####
#####`);

  expectPart1(testInput, 30);
});

test("Non square map", () => {
  const testInput = formatInput(`#...#.
......
......
......
#...##`);

  expectPart1(testInput, 1);
});

test("Wide map with squares touching the bottom row", () => {
  const testInput = formatInput(`##....
##....
##....`);

  expectPart1(testInput, 2);
});

test("1 square", () => {
  const testInput = formatInput(`#...#
.....
.....
.....
#...#`);

  expectPart2(testInput, 1);
});

test("1 square", () => {
  const testInput = formatInput(`.#...
....#
.....
#....
...#.`);

  expectPart2(testInput, 1);
});

test("1 square", () => {
  const testInput = formatInput(`..#..
.....
#...#
.....
..#..`);

  expectPart2(testInput, 1);
});

test("1 square", () => {
  const testInput = formatInput(`....#..
.......
#......
.......
......#
.......
..#....`);

  expectPart2(testInput, 1);
});

test("6 square", () => {
  const testInput = formatInput(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`);

  expectPart2(testInput, 6);
});

test("6 square", () => {
  const testInput = formatInput(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`);

  expectPart2(testInput, 6);
});

test("5 square", () => {
  const testInput = formatInput(`#.###
.##.#
##.##
.#.#.
.##.#`);

  expectPart2(testInput, 5);
});

test("196 square", () => {
  const testInput = formatInput(`#######
#######
#######
#######
#######
#######
#######`);

  expectPart2(testInput, 196);
});
