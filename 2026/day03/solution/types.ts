export type NumberOfSquares = number;

export type ForestMap = Tile[][];
export const tiles = [".", "#"] as const;
export type Tile = (typeof tiles)[number];

// reading grid[y][x]
export type Coord = [x: number, y: number];
export type Coords = [x: number, y: number][];
export type FourCoords = [Coord, Coord, Coord, Coord];
