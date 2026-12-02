type Part<T> = (value: T) => unknown;

export const run = <T>(value: T, parts: Record<string, Part<T>>) => {
  for (const [name, part] of Object.entries(parts)) {
    console.log(`${name}: ${part(value)}`);
  }
};
