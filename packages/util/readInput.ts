import fs from 'node:fs';

export const readInput = (dir: string) =>
  fs.readFileSync(`${dir}/../input.txt`).toString().trimEnd();
