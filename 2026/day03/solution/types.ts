export type NumberOfSquares = number;

export type ForestMap = Tile[][];
export const tiles = [".", "#"] as const;
export type Tile = (typeof tiles)[number];

// reading grid[coord.y][coord.x]
export type Coord = { x: number; y: number };
export type Coords = Coord[];
// Top left, top right, bottom left, bottom right
export type FourCoords = [Coord, Coord, Coord, Coord];
