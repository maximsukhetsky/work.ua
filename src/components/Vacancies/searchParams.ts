import type { SearchFormData } from "@models/searchForm";
import type { VacanciesParams } from "@models/vacancy";
import { parseInteger } from "@utils/common";

// URL → API params; page is always set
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

// Built from the parsed params: ?salaryFrom=abc leaves the field empty
export const searchParamsToFormData = (searchParams: URLSearchParams): SearchFormData => {
  const { q, city, salaryFrom, remote } = searchParamsToVacanciesParams(searchParams);

  return {
    search: q ?? "",
    cityId: String(city ?? ""),
    salaryFrom: String(salaryFrom ?? ""),
    isRemote: Boolean(remote),
  };
};

// Only filled fields; page is left out, so a new search opens on page 1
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
