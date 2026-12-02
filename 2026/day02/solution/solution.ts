import { PuzzleInput, Result, waypoints } from "./types";

const repeatedWaypoints = Array.from({ length: 3 }, () => waypoints).flat();

export const solution = (puzzleInput: PuzzleInput): Result => {
  let distance = 0;
  puzzleInput.unshift("r");

  puzzleInput.forEach((wp, index) => {
    const waypointIndex = repeatedWaypoints.findIndex((el) => el === wp);
    const waypointsFromCurrentPosition = repeatedWaypoints.toSpliced(0, waypointIndex + 1);

    const nextWaypoint = puzzleInput[index + 1];
    const nextWaypointIndex = waypointsFromCurrentPosition.findIndex((el) => el === nextWaypoint);
    distance += nextWaypointIndex + 1;
  });

  return distance;
};
