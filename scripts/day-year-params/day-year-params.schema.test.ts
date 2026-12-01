import { expect, it } from 'vitest';
import { DayYearParams } from './day-year-params.schema';

it.each([
  {
    day: 5,
    year: 2015,
    valid: true,
  },
  {
    day: 1,
    year: 2100,
    valid: false,
  },
  {
    day: 5,
    year: 2012,
    valid: false,
  },
  {
    day: 11,
    year: 2025,
    valid: true,
  },
  {
    day: 20,
    year: 2025,
    valid: false,
  },
  {
    day: 20,
    year: 2022,
    valid: true,
  },
])('valid and invalid tests', ({ day, year, valid }) => {
  expect(DayYearParams.safeParse({ day, year }).success).toBe(valid);
});
