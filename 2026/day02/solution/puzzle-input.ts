import { RawInput, readInput } from "@aoc/harness";
import { Waypoint, Waypoints, waypoints } from "./types";

const isWaypoint = (char: string): char is Waypoint => {
  return waypoints.some((waypoint) => waypoint === char);
};

export const formatInput = (input: RawInput) => input.split("").filter((char) => isWaypoint(char));

export const puzzleInput: Waypoints = formatInput(readInput(import.meta.dirname));
