import { NumberOfSquares, ForestMap, FourCoords, Coord } from "./types";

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
  const rows = forestMap.length;
  const cols = forestMap[0].length;
  const maxSquareWidth = Math.max(rows, cols);
  let numberOfSquares = 0;

  for (let squareWidth = 1; squareWidth < maxSquareWidth; squareWidth++) {
    for (let x = 0; x < rows - squareWidth; x++) {
      for (let y = 0; y < cols - squareWidth; y++) {
        const coords = generateCoords({ x, y }, squareWidth, config?.allowRotations);

        numberOfSquares += coords.filter((coord) => isSquare(forestMap, coord)).length;
      }
    }
  }

  return numberOfSquares;
};

const generateCoords = ({ x, y }: Coord, squareWidth: number, rotate?: boolean): FourCoords[] => {
  const adjustedX = x + squareWidth;
  const adjustedY = y + squareWidth;

  const square: FourCoords = [
    { x, y },
    { x: adjustedX, y },
    { x, y: adjustedY },
    { x: adjustedX, y: adjustedY },
  ];

  const coords: FourCoords[] = [square];

  if (rotate && squareWidth > 1) {
    for (let i = 1; i < squareWidth; i++) {
      coords.push(rotateCoords(square, i));
    }
  }

  return coords;
};

const rotateCoords = (coords: FourCoords, increments: number): FourCoords => {
  return [
    // Top left
    { x: coords[0].x + increments, y: coords[0].y },
    // Top right
    { x: coords[1].x, y: coords[1].y + increments },
    // Bottom left
    { x: coords[2].x, y: coords[2].y - increments },
    // Bottom right
    { x: coords[3].x - increments, y: coords[3].y },
  ];
};

const isSquare = (map: ForestMap, coords: FourCoords) => {
  return coords.every((coord) => map[coord.y][coord.x] === "#");
};
