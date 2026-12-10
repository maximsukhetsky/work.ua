// Missing, non-numeric, fractional or below-min values become undefined
export const parseInteger = (value: string | null | undefined, min: number) => {
  if (!value) {
    return undefined;
  }

  const number = Number(value);

  return Number.isInteger(number) && number >= min ? number : undefined;
};
