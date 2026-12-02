import { readInput } from "@aoc/harness";
import { PuzzleInput } from "./types";

export const puzzleInput: PuzzleInput = readInput(import.meta.dirname)
  .split("\n")
  .map(Number);
