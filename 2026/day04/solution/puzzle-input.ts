import { readInput } from "@aoc/harness";
import { Barcodes, Color, colors } from "./types";

const isColor = (char: string): char is Color => {
  return colors.some((color) => color === char);
};

export const formatInput = (input: string) =>
  input.split("\n").map((line) => line.split("").filter((char) => isColor(char)));

export const puzzleInput: Barcodes = formatInput(readInput(import.meta.dirname));
