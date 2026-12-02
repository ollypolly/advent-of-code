import { expect, test } from "vitest";
import { calculateProgramDistance, calculateRearrangedDistance } from "./solution";
import { Part1Result, Part2Result, Waypoints } from "./types";
import { formatInput, puzzleInput } from "./puzzle-input";

const expectPart1 = (input: Waypoints, result: Part1Result) =>
  expect(calculateProgramDistance(input)).toStrictEqual(result);

const expectPart2 = (input: Waypoints, result: Part2Result) =>
  expect(calculateRearrangedDistance(input)).toStrictEqual(result);

test("A robot with program roygbv would travel a total distance of 11", () => {
  expectPart1(formatInput("roygbv"), 11);
});

test("A robot with program vbgyor would travel a total distance of 30", () => {
  expectPart1(formatInput("vbgyor"), 30);
});

test("A robot with program vvvvvv would travel a total distance of 35", () => {
  expectPart1(formatInput("vvvvvv"), 35);
});

test("A robot with program from the input would travel a total distance of 3681", () => {
  expectPart1(puzzleInput, 3681);
});

test("The program vrvbvg could be rearranged into rvvvbg, a total distance of 33", () => {
  expectPart2(formatInput("vrvbvg"), 33);
});

test("The program groovyyoyo could be rearranged for a total distance of 55", () => {
  expectPart2(formatInput("groovyyoyo"), 55);
});

test("The program roygbvroygbvroygbv could be rearranged for a total distance of 103", () => {
  expectPart2(formatInput("roygbvroygbvroygbv"), 103);
});

test("The program from the input could be rearranged for a total distance of 5935", () => {
  expectPart2(puzzleInput, 5935);
});
