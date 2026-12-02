import { Part1Result, Part2Result, PuzzleInput, Waypoint, waypoints } from "./types";

const repeatedWaypoints = Array.from({ length: 2 }, () => waypoints).flat();

const distanceToWaypoint = (to: Waypoint, from: Waypoint) => {
  // Generate next possible waypoints
  const waypointIndex = repeatedWaypoints.findIndex((el) => el === from);
  const waypointsFromCurrentPosition = repeatedWaypoints.toSpliced(0, waypointIndex + 1);

  const nextWaypointIndex = waypointsFromCurrentPosition.findIndex((el) => el === to);
  return nextWaypointIndex + 1;
};

// Part 1
export const calculateProgramDistance = (puzzleInput: PuzzleInput): Part1Result => {
  let distance = 0;
  // Add starting position
  const prefixedInput = puzzleInput.toSpliced(0, 0, "r");

  prefixedInput.forEach((wp, index) => {
    const nextWaypoint = prefixedInput[index + 1];

    distance += distanceToWaypoint(nextWaypoint, wp);
  });

  return distance;
};

const rearrangeProgram = (puzzleInput: PuzzleInput) => {
  // Waypoints in order of highest distance from the start r
  const order: PuzzleInput = ["r", "v", "b", "g", "y", "o"];

  const reorderedInput: PuzzleInput = puzzleInput.toSorted(
    (a, b) => order.indexOf(a) - order.indexOf(b),
  );

  return reorderedInput;
};

// Part 2
export const calculateRearrangedDistance = (puzzleInput: PuzzleInput): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(puzzleInput));
};
