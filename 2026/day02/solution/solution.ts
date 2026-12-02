import { Part1Result, Part2Result, PuzzleInput, waypoints } from "./types";

const repeatedWaypoints = Array.from({ length: 3 }, () => waypoints).flat();

// Part 1
export const calculateProgramDistance = (puzzleInput: PuzzleInput): Part1Result => {
  let distance = 0;
  const prefixedInput = puzzleInput.toSpliced(0, 0, "r");

  prefixedInput.forEach((wp, index) => {
    const waypointIndex = repeatedWaypoints.findIndex((el) => el === wp);
    const waypointsFromCurrentPosition = repeatedWaypoints.toSpliced(0, waypointIndex + 1);

    const nextWaypoint = prefixedInput[index + 1];
    const nextWaypointIndex = waypointsFromCurrentPosition.findIndex((el) => el === nextWaypoint);
    distance += nextWaypointIndex + 1;
  });

  return distance;
};

const rearrangeProgram = (puzzleInput: PuzzleInput) => {
  return puzzleInput;
};

// Part 2
export const calculateRearrangedDistance = (puzzleInput: PuzzleInput): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(puzzleInput));
};
