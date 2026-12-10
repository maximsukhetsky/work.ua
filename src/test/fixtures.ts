import type { VacanciesResponse, Vacancy } from "@models/vacancy";

// A complete vacancy; a test overrides only the fields it checks
export const makeVacancy = (overrides: Partial<Vacancy> = {}): Vacancy => ({
  id: 1,
  title: "Frontend-розробник",
  company: { name: "Студія Піксель", logo: null },
  city: { id: 1, name: "Київ" },
  salary: { from: 25000, to: 35000 },
  remote: false,
  tags: ["React"],
  description: "Перший абзац.\nДругий абзац.",
  publishedAt: "2026-12-01T10:00:00.000Z",
  isHot: false,
  isClosed: false,
  isFavorite: false,
  ...overrides,
});

export const makeVacanciesResponse = (
  items: Vacancy[],
  overrides: Partial<VacanciesResponse> = {},
): VacanciesResponse => ({
  items,
  total: items.length,
  page: 1,
  pages: 1,
  ...overrides,
});
