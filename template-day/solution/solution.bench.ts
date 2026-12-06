import { test } from "vitest";
import { part1, part2 } from "./solution";
import { puzzleInput } from "./puzzle-input";

test("benchmarking", async ({ bench }) => {
  await bench("part 1", () => {
    part1(puzzleInput);
  }).run();
  await bench("part 2", () => {
    part2(puzzleInput);
  }).run();
});
