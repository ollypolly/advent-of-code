import { NumberOfSquares, ForestMap, FourCoords, Coord, Coords } from "./types";

export const part1 = (forestMap: ForestMap): NumberOfSquares => {
  return findSquares(forestMap);
};

export const part2 = (forestMap: ForestMap) => {
  return findSquares(forestMap, {
    allowRotations: true,
  });
};

const findSquares = (
  forestMap: ForestMap,
  config?: { allowRotations: boolean },
): NumberOfSquares => {
  const maxSquareSize = Math.max(forestMap.length, forestMap[0].length);
  let numberOfSquares = 0;

  for (let gridSize = 1; gridSize < maxSquareSize; gridSize++) {
    for (let x = 0; x < maxSquareSize - gridSize; x++) {
      for (let y = 0; y < maxSquareSize - gridSize; y++) {
        const coords = generateCoords([x, y], gridSize, config?.allowRotations);

        numberOfSquares += coords.filter((coord) => isSquare(forestMap, coord)).length;
      }
    }
  }

  return numberOfSquares;
};

const generateCoords = (origin: Coord, gridSize: number, rotate?: boolean): FourCoords[] => {
  // Rotate coords clockwise until they are back to the start
  const square: FourCoords = [
    [origin[0], origin[1]],
    [origin[0] + gridSize, origin[1]],
    [origin[0], origin[1] + gridSize],
    [origin[0] + gridSize, origin[1] + gridSize],
  ];

  return [square];
};

const rotateCoords = (coords: Coords): Coords => {};

// Has tree at each corner
const isSquare = (map: ForestMap, coords: FourCoords) => {
  return coords.every((coord) => map[coord[1]][coord[0]] === "#");
};
