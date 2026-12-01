import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import z from 'zod';
import { today } from '../today';
import { DayYearParams } from '../day-year-params/day-year-params.schema';

// readArgs
// If no year: use this year when in december, last year when not
// If no day, in december - use today's day
// If no day, outside december - throw and ask for day or day/year
// If day and no year - fallback to most recent december year
// If day and year - woopie

// applyDefaults
// Have defaults applied like const { day = today, year = mostRecentYear } = options;

// Parse and validate
// Have unvalidated and valid types and vars - RawArgs and PuzzleDate as a plaindate using infer

// Use Formatting and mapper functions - date format - padded values
// Use running command functions
// Copying folder function

const root = join(import.meta.dirname, '..', '..');

const [dayParam, yearParam] = process.argv.slice(2);

if (!yearParam && today.month !== 12) {
  console.error('Not December, please specify year');
  process.exit(1);
}

const unparsedDay = dayParam ?? today.day.toString();
const unparsedYear = yearParam ?? today.year.toString();

const result = DayYearParams.safeParse({
  day: unparsedDay,
  year: unparsedYear,
});
if (result.error) {
  console.error(z.prettifyError(result.error));
  process.exit(1);
}

const { day, year } = result.data;
const dayName = String(day).padStart(2, '0');
const date = Temporal.PlainDate.from({ day, month: 12, year });

const path = join(root, `${year}`, `day${dayName}`);
if (fs.existsSync(path)) {
  const formattedDate = date.toLocaleString(undefined, { dateStyle: 'long' });
  console.error(`${formattedDate}'s Puzzle already exists`);
  process.exit(1);
}

fs.cpSync(`${root}/template-day`, path, { recursive: true });

execFileSync(`pnpm`, [`pkg`, `set`, `name=@aoc/${year}-day${dayName}`], {
  cwd: path,
});

execFileSync('pnpm', ['i'], { cwd: root, stdio: 'inherit' });
