export const waypoints = ["r", "o", "y", "g", "b", "v"] as const;
export type Waypoint = (typeof waypoints)[number];
export type Waypoints = Waypoint[];

export type Distance = number;
