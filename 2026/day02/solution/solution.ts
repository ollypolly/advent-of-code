import { Distance, Waypoint, Waypoints, waypoints } from "./types";

const START_POSITION: Waypoint = "r";
const WAYPOINTS_LENGTH = waypoints.length;

const distanceToWaypoint = (from: Waypoint, to: Waypoint) => {
  const fromIndex = waypoints.indexOf(from);
  const toIndex = waypoints.indexOf(to);

  // Landing on the same color (which would be 0) is instead WAYPOINTS_LENGTH as it would have done a full lap
  return (toIndex - fromIndex + WAYPOINTS_LENGTH) % WAYPOINTS_LENGTH || WAYPOINTS_LENGTH;
};

// Part 1
export const calculateProgramDistance = (program: Waypoints): Distance => {
  const positions = [START_POSITION, ...program];
  const moves = positions.slice(1).map((to, i) => [positions[i], to] as const);

  return moves.reduce((distance, [from, to]) => distance + distanceToWaypoint(from, to), 0);
};

const rearrangeProgram = (program: Waypoints) => {
  // Some colors are full laps like r->r gives maximum 6, so grouping colors together is best for maximum laps
  // On a circular diagram, each next highest distance would be "behind" the current position
  return program.toSorted(
    (a, b) => distanceToWaypoint(START_POSITION, b) - distanceToWaypoint(START_POSITION, a),
  );
};

// Part 2
export const calculateRearrangedDistance = (program: Waypoints): Distance => {
  return calculateProgramDistance(rearrangeProgram(program));
};
