import { test } from "vitest";
import { part1 } from "./solution";
import { makeExpectPart } from "@aoc/harness/test";
import { formatInput } from "./puzzle-input";

const expectPart1 = makeExpectPart(part1);
// const expectPart2 = makeExpectPart(part2);

test("rgbrgbrgbr is 3", () => {
  const testInput = "rgbrgbrgbr";
  expectPart1(formatInput(testInput), 3);
});

test("?rv is 2", () => {
  const testInput = "?rv";
  expectPart1(formatInput(testInput), 2);
});

test("o??v???y is 5", () => {
  const testInput = "o??v???y";
  expectPart1(formatInput(testInput), 5);
});

test("??bg?v?? is 4", () => {
  const testInput = "??bg?v??";
  expectPart1(formatInput(testInput), 4);
});

test("??b????? is 1", () => {
  const testInput = "??b?????";
  expectPart1(formatInput(testInput), 1);
});
