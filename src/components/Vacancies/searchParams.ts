import type { SearchFormData } from "@models/searchForm";
import type { VacanciesParams } from "@models/vacancy";

// The URL is typed by hand: a missing, non-numeric (NaN), fractional or too small number
// is dropped (undefined), so it never reaches the request
const parseInteger = (value: string | null, min: number) => {
  if (!value) {
    return undefined;
  }

  const number = Number(value);

  return Number.isInteger(number) && number >= min ? number : undefined;
};

// URL search params → GET /vacancies params. page is always set, so the list
// and the pagination get one number to work with
export const searchParamsToVacanciesParams = (
  searchParams: URLSearchParams,
): VacanciesParams & { page: number } => {
  const q = searchParams.get("q")?.trim();

  return {
    q: q ? q : undefined,
    city: parseInteger(searchParams.get("city"), 1),
    salaryFrom: parseInteger(searchParams.get("salaryFrom"), 0),
    remote: searchParams.get("remote") === "1" ? 1 : undefined,
    page: parseInteger(searchParams.get("page"), 1) ?? 1,
  };
};

// URL → initial form values. Built from the parsed params, so the form shows exactly
// what was searched: ?salaryFrom=abc leaves the field empty
export const searchParamsToFormData = (searchParams: URLSearchParams): SearchFormData => {
  const { q, city, salaryFrom, remote } = searchParamsToVacanciesParams(searchParams);

  return {
    search: q ?? "",
    cityId: String(city ?? ""),
    salaryFrom: String(salaryFrom ?? ""),
    isRemote: Boolean(remote),
  };
};

// Form → URL on submit: only filled fields get into the URL. page is left out,
// so a new search always opens on the first page
export const formDataToSearchParams = (formData: SearchFormData) => {
  const searchParams = new URLSearchParams();
  const search = formData.search.trim();

  if (search) {
    searchParams.set("q", search);
  }

  if (formData.cityId) {
    searchParams.set("city", formData.cityId);
  }

  if (formData.salaryFrom) {
    searchParams.set("salaryFrom", formData.salaryFrom);
  }

  if (formData.isRemote) {
    searchParams.set("remote", "1");
  }

  return searchParams;
};
