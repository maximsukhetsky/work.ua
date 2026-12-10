import { describe, expect, it } from "vitest";
import { formatSalary } from "./vacancies";

// Intl separates thousands with a non-breaking space
const NBSP = " ";

describe("formatSalary", () => {
  it.each([
    { salary: { from: 25000, to: 35000 }, expected: `25${NBSP}000 – 35${NBSP}000 грн` },
    { salary: { from: 25000 }, expected: `від 25${NBSP}000 грн` },
    { salary: { to: 35000 }, expected: `до 35${NBSP}000 грн` },
    { salary: null, expected: null },
  ])("formats $salary as $expected", ({ salary, expected }) => {
    expect(formatSalary(salary)).toBe(expected);
  });
});
