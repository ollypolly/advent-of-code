import { Distance, Part1Result, Part2Result, PuzzleInput, Waypoint, waypoints } from "./types";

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
  const reorderedInput: PuzzleInput = [];
  const options = [...puzzleInput];
  const length = puzzleInput.length;
  let prevWaypoint: Waypoint = "r";

  // For each possible space i the program
  for (let i = 0; i < length; i++) {
    // Find highest distance of the unique options
    const uniqueWaypoints = [...new Set(options)];
    const optionDistances: Map<Waypoint, Distance> = new Map();

    uniqueWaypoints.forEach((wp) => {
      const distance = distanceToWaypoint(wp, prevWaypoint);
      optionDistances.set(wp, distance);
    });

    const sortedOptions = optionDistances
      .entries()
      .toArray()
      .toSorted(
        ([waypointA, distanceA], [waypointB, distanceB]) =>
          distanceB - distanceA || waypointB.localeCompare(waypointA),
      );

    const [best, ..._rest] = sortedOptions;

    if (best) {
      const bestOptionWaypoint = best[0];
      reorderedInput.push(bestOptionWaypoint);

      const bestOptionIndex = options.findIndex((el) => el === bestOptionWaypoint);
      options.splice(bestOptionIndex, 1);
    }
  }

  return reorderedInput;
};

// Part 2
export const calculateRearrangedDistance = (puzzleInput: PuzzleInput): Part2Result => {
  return calculateProgramDistance(rearrangeProgram(puzzleInput));
};
