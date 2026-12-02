import { expect } from "vitest";

export const makeExpectPart =
  <Input, Result>(part: (input: Input) => Result) =>
  (input: Input, result: Result) =>
    expect(part(input)).toStrictEqual(result);
