import { PuzzleInput, Result, waypoints } from "./types";

const repeatedWaypoints = Array.from({ length: 3 }, () => waypoints).flat();

const calculateProgramDistance = (puzzleInput: PuzzleInput) => {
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

const calculateRearrangedDistance = (puzzleInput: PuzzleInput) => {
  return calculateProgramDistance(rearrangeProgram(puzzleInput));
};

export const solution = (puzzleInput: PuzzleInput): Result => {
  return {
    distance: calculateProgramDistance(puzzleInput),
    rearrangedDistance: calculateRearrangedDistance(puzzleInput),
  };
};
