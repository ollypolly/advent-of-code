import { readInput } from "@aoc/util";
import { PuzzleInput, RawInput, Waypoint, waypoints } from "./types";

const isWaypoint = (char: string): char is Waypoint => {
  return waypoints.some((wp) => wp === char);
};

export const formatInput = (input: RawInput) => input.split("").filter((wp) => isWaypoint(wp));

export const puzzleInput: PuzzleInput = formatInput(readInput(import.meta.dirname));
