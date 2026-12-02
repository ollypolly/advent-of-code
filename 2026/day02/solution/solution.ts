import { Part1Result, Part2Result, Waypoint, Waypoints, waypoints } from "./types";

const START_POSITION: Waypoint = "r";

const distanceToWaypoint = (from: Waypoint, to: Waypoint) => {
  const fromIndex = waypoints.indexOf(from);
  const toIndex = waypoints.indexOf(to);
  const length = waypoints.length;

  // Use modulo arithmetic for circular distance
  return (toIndex - fromIndex + length) % length || length;
};

// Part 1
export const calculateProgramDistance = (program: Waypoints): Part1Result => {
  let distance = 0;
  const programWithStart = [START_POSITION, ...program];

  programWithStart.forEach((wp, index) => {
    const nextWaypoint = programWithStart[index + 1];

    if (nextWaypoint) {
      distance += distanceToWaypoint(wp, nextWaypoint);
    }
  });

  return distance;
};

const rearrangeProgram = (program: Waypoints) => {
  // Waypoints in order of highest distance from the start r
  const order: Waypoint[] = ["r", "v", "b", "g", "y", "o"];

  return program.toSorted((a, b) => order.indexOf(a) - order.indexOf(b));
};

// Part 2
export const calculateRearrangedDistance = (program: Waypoints): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(program));
};
