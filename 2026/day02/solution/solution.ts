import { Part1Result, Part2Result, Waypoint, Waypoints, waypoints } from "./types";

const START_POSITION: Waypoint = "r";
const WAYPOINTS_LENGTH = waypoints.length;

const distanceToWaypoint = (from: Waypoint, to: Waypoint) => {
  const fromIndex = waypoints.indexOf(from);
  const toIndex = waypoints.indexOf(to);

  // Use modulo arithmetic for circular distance
  return (toIndex - fromIndex + WAYPOINTS_LENGTH) % WAYPOINTS_LENGTH || WAYPOINTS_LENGTH;
};

// Part 1
export const calculateProgramDistance = (program: Waypoints): Part1Result => {
  const positions = [START_POSITION, ...program];
  const moves = positions.slice(1).map((to, i) => [positions[i], to] as const);

  return moves.reduce((distance, [from, to]) => distance + distanceToWaypoint(from, to), 0);
};

const rearrangeProgram = (program: Waypoints) => {
  return program.toSorted(
    (a, b) => distanceToWaypoint(START_POSITION, b) - distanceToWaypoint(START_POSITION, a),
  );
};

// Part 2
export const calculateRearrangedDistance = (program: Waypoints): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(program));
};
