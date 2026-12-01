import { readInput } from '../../../util/readInput';
import { Input } from './types';

export const input: Input = readInput(import.meta.dirname)
  .split('\n')
  .map((line) => Number(line));
