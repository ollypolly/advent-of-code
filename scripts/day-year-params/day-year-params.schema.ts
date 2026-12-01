import * as z from 'zod';
import { today } from '../today';

export const DayYearParams = z
  .object({
    day: z.coerce
      .number()
      .int()
      .min(1, { abort: true })
      .max(25, { abort: true }),
    year: z.coerce.number().int().min(2015, { abort: true }),
  })
  .refine(
    (params) => {
      if (params.year >= 2025 && params.day > 12) {
        return false;
      }

      return true;
    },
    { error: 'Puzzles in 2025 and later only go up to 12', path: ['day'] },
  )
  .refine(
    (params) => {
      const paramsDate = Temporal.PlainDate.from({
        day: params.day,
        month: 12,
        year: params.year,
      });

      if (Temporal.PlainDate.compare(paramsDate, today) > 0) {
        return false;
      }

      return true;
    },
    { error: 'Puzzle is not out yet', path: ['day'] },
  );
