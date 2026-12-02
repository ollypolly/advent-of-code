# TODO

- move template
- make CLI package and move scripts - use `citty`
- refactor new-day
- add fetch-input
- clean up harness - raw input is a bit useless
  - readInput assumes where the input.txt is
  - unused package.json fields
- visualizations vite app with optional visualization.ts in the packages - `p5.js`
- Add `vitest` benchmarking to template
  - Check big O notation on puzzles

Example folder structure:

advent-of-code/
├── 2026/
│   └── day02/
│       ├── package.json      # @aoc/2026-day02
│       ├── input.txt         # gitignored, if inputs shouldn't be committed
│       ├── solution/
│       │   ├── solution.ts   # part1/part2, built on a steps generator
│       │   ├── solution.test.ts
│       │   └── ...
│       └── visualization.ts  # optional: draws this day's steps
├── apps/
│   └── visualizer/           # one Vite app, finds visualization.ts files
├── packages/
│   ├── cli/                  # aoc new / aoc fetch / aoc run
│   │   ├── package.json      # has the "bin" field
│   │   └── src/
│   │       ├── commands/
│   │       │   ├── new-day.ts
│   │       │   └── fetch-input.ts
│   │       ├── puzzle-date/  # was day-year-params
│   │       └── today.ts
│   └── harness/              # read input, run parts, test helpers
├── templates/
│   └── day/                  # was template-day
├── package.json
└── pnpm-workspace.yaml       # add "apps/*"
