import { readInput } from "@aoc/harness";
import { Tile, tiles } from "./types";

const isTiles = (char: string): char is Tile => {
  return tiles.some((tile) => tile === char);
};

export const formatInput = (input: string) =>
  input.split("\n").map((row) => row.split("").filter((char) => isTiles(char)));

export const puzzleInput = formatInput(readInput(import.meta.dirname));
