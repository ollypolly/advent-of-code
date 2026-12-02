import { expect, test } from "vitest";
import { solution } from "./solution";
import { PuzzleInput, Result } from "./types";
import { formatInput, puzzleInput } from "./puzzle-input";

const expectSolution = (input: PuzzleInput, result: Result) =>
  expect(solution(input)).toStrictEqual(result);

test("A robot with program roygbv would travel a total distance of 11", () => {
  expectSolution(formatInput("roygbv"), {
    distance: 11,
    rearrangedDistance: 11,
  });
});

test("A robot with program vbgyor would travel a total distance of 30", () => {
  expectSolution(formatInput("vbgyor"), {
    distance: 30,
    rearrangedDistance: 30,
  });
});

test("A robot with program vvvvvv would travel a total distance of 35", () => {
  expectSolution(formatInput("vvvvvv"), {
    distance: 35,
    rearrangedDistance: 35,
  });
});

test("A robot with program from part1's input would travel a total distance of 3681", () => {
  expectSolution(puzzleInput, {
    distance: 3681,
    rearrangedDistance: 3681,
  });
});
