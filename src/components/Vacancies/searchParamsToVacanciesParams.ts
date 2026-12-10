import type { VacanciesParams } from "@models/vacancy";

// URL search params → GET /vacancies params. page is always set, so the list
// and the pagination get one number to work with
export const searchParamsToVacanciesParams = (
  searchParams: URLSearchParams,
): VacanciesParams & { page: number } => {
  const page = Number(searchParams.get("page"));

  // The URL is typed by hand: a missing (Number(null) = 0), non-numeric (NaN), fractional
  // or < 1 page falls back to the first page
  return { page: Number.isInteger(page) && page >= 1 ? page : 1 };
};
