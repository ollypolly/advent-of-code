import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';

const AOC_TZ = 'America/New_York';
const today = Temporal.Now.plainDateISO(AOC_TZ);

const root = join(import.meta.dirname, '..');

const [dayParam, yearParam] = process.argv.slice(2);

if (!dayParam && !yearParam) {
  if (today.month !== 12) {
    console.error('Not December, please specify day or year');
    process.exit(1);
  }
}

// TODO validate day with zod
// TODO validate year with zod
// TODO pad year if needed with 20
const unpaddedDay = dayParam ?? today.day.toString();
const day = unpaddedDay.padStart(2, '0');
const year = yearParam ?? today.year.toString();

const path = join(root, year, `day${day}`);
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
