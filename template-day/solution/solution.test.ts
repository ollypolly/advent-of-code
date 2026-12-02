import { describe, test } from "vitest";
import { part1, part2 } from "./solution";
import { makeExpectPart } from "@aoc/harness/test";

const expectPart1 = makeExpectPart(part1);
const expectPart2 = makeExpectPart(part2);

describe("part 1", () => {
  test("example test 1", () => {
    const testInput = "hello world";
    expectPart1(testInput, "replace me");
  });
});

describe("part 2", () => {
  test("example test 2", () => {
    const testInput = "hello world";
    expectPart2(testInput, "replace me");
  });
});
