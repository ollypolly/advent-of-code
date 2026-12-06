import { NumberOfSquares, ForestMap, FourCoords, Coord } from "./types";

export const part1 = (forestMap: ForestMap): NumberOfSquares => {
  const maxSquareSize = Math.max(forestMap.length, forestMap[0].length);
  let numberOfSquares = 0;

  for (let gridSize = 1; gridSize < maxSquareSize; gridSize++) {
    for (let x = 0; x < maxSquareSize - gridSize; x++) {
      for (let y = 0; y < maxSquareSize - gridSize; y++) {
        const squareCoords = generateSquareCoords([x, y], gridSize);
        if (isSquare(forestMap, squareCoords)) {
          numberOfSquares++;
        }
      }
    }
  }

  return numberOfSquares;
};

// Has tree at each corner
const isSquare = (map: ForestMap, coords: FourCoords) => {
  return coords.every((coord) => map[coord[1]][coord[0]] === "#");
};

const generateSquareCoords = (origin: Coord, gridSize: number): FourCoords => {
  return [
    [origin[0], origin[1]],
    [origin[0] + gridSize, origin[1]],
    [origin[0], origin[1] + gridSize],
    [origin[0] + gridSize, origin[1] + gridSize],
  ];
};

export const part2 = (_puzzleInput: ForestMap) => {
  return "replace me";
};
