import { Part1Result, Part2Result, Waypoint, Waypoints, waypoints } from "./types";

const repeatedWaypoints = Array.from({ length: 2 }, () => waypoints).flat();

const distanceToWaypoint = (from: Waypoint, to: Waypoint) => {
  // Generate next possible waypoints
  const waypointIndex = repeatedWaypoints.findIndex((el) => el === from);
  const waypointsFromCurrentPosition = repeatedWaypoints.toSpliced(0, waypointIndex + 1);

  const nextWaypointIndex = waypointsFromCurrentPosition.findIndex((el) => el === to);
  return nextWaypointIndex + 1;
};

// Part 1
export const calculateProgramDistance = (program: Waypoint[]): Part1Result => {
  let distance = 0;
  // Add starting position
  const prefixedInput = program.toSpliced(0, 0, "r");

  prefixedInput.forEach((wp, index) => {
    const nextWaypoint = prefixedInput[index + 1];

    distance += distanceToWaypoint(wp, nextWaypoint);
  });

  return distance;
};

const rearrangeProgram = (program: Waypoint[]) => {
  // Waypoints in order of highest distance from the start r
  const order: Waypoint[] = ["r", "v", "b", "g", "y", "o"];

  return program.toSorted((a, b) => order.indexOf(a) - order.indexOf(b));
};

// Part 2
export const calculateRearrangedDistance = (program: Waypoints): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(program));
};
