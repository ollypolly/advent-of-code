import { readInput } from '@aoc/util';
import { PuzzleInput } from './types';

export const puzzleInput: PuzzleInput = readInput(import.meta.dirname)
  .split('\n')
  .map(Number);
