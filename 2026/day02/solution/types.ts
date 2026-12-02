export const waypoints = ["r", "o", "y", "g", "b", "v"] as const;
export type Waypoint = (typeof waypoints)[number];
export type RawInput = string;
export type PuzzleInput = Waypoint[];

export type Part1Result = number;
export type Part2Result = number;
