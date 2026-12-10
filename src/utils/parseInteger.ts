// URL values are typed by hand: a missing, non-numeric (NaN), fractional or too small number
// is dropped (undefined), so it never reaches a request
export const parseInteger = (value: string | null | undefined, min: number) => {
  if (!value) {
    return undefined;
  }

  const number = Number(value);

  return Number.isInteger(number) && number >= min ? number : undefined;
};
