import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { NewDayParams } from './params.schema';
import z from 'zod';
import { today } from './today';

const root = join(import.meta.dirname, '..', '..');

const [dayParam, yearParam] = process.argv.slice(2);

if (!dayParam && !yearParam) {
  if (today.month !== 12) {
    console.error('Not December, please specify day or year');
    process.exit(1);
  }
}

const unparsedDay = dayParam ?? today.day.toString();
const unparsedYear = yearParam ?? today.year.toString();

const result = NewDayParams.safeParse({ day: unparsedDay, year: unparsedYear });
if (result.error) {
  console.error(z.prettifyError(result.error));
  process.exit(1);
}

const { day: unpaddedDay, year } = result.data;
const day = String(unpaddedDay).padStart(2, '0');

const path = join(root, `${year}`, `day${day}`);
if (fs.existsSync(path)) {
  console.error('Path already exists');
  process.exit(1);
}

fs.cpSync(`${root}/template-day`, path, { recursive: true });

execFileSync(`pnpm`, [`pkg`, `set`, `name=@aoc/${year}-day${day}`], {
  cwd: path,
});

execFileSync('pnpm', ['i'], { cwd: root, stdio: 'inherit' });

// TODO fetch input using AOC cookie in env.local
