import { useGetVacanciesQuery } from "@api/vacancies";
import type { SearchFormData } from "@models/searchForm";
import { useSearchParams } from "react-router";
import {
  formDataToSearchParams,
  searchParamsToFormData,
  searchParamsToVacanciesParams,
} from "./searchParams";

// Ties the URL to the vacancies request: reads the params, requests the page,
// changes the page and the filters
export const useVacanciesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = searchParamsToVacanciesParams(searchParams);
  const formData = searchParamsToFormData(searchParams);

  // The filters in the URL without page, in one normalized form
  const filtersKey = formDataToSearchParams(formData).toString();

  const { data, currentData, isLoading, isFetching, isError } = useGetVacanciesQuery(params);

  // ?page=100 typed by hand while there are 4 pages; no results still have page 1.
  // Judged by the response itself (its page vs its pages), so it stays true after the redirect
  // until the last page arrives: the page loader covers the whole switch, with no empty list
  const lastPage = Math.max(data?.pages ?? 1, 1);
  const isPageOutOfRange = (data?.page ?? 1) > lastPage;

  // Updater form keeps the other params (filters) in the URL
  const setPage = (page: number) => {
    setSearchParams((prevSearchParams) => {
      prevSearchParams.set("page", String(page));
      return prevSearchParams;
    });
  };

  // A new search replaces the whole URL, so page is dropped and the list opens on page 1.
  // The same search changes nothing: no new history entry, no page reset
  const setFilters = (nextFormData: SearchFormData) => {
    const nextSearchParams = formDataToSearchParams(nextFormData);

    if (nextSearchParams.toString() !== filtersKey) {
      setSearchParams(nextSearchParams);
    }
  };

  // The URL search with another page and the same other params (filters), for a redirect
  const getPageSearch = (page: number) => {
    const pageSearchParams = new URLSearchParams(searchParams);
    pageSearchParams.set("page", String(page));

    return `?${pageSearchParams.toString()}`;
  };

  return {
    // data keeps the previous response while another page loads
    data,
    page: params.page,
    formData,
    filtersKey,
    lastPage,
    isLoading,
    isError,
    // Another page or search is loading: the previous list stays dimmed,
    // so the page height doesn't jump
    isListUpdating: isFetching && !currentData,
    isPageOutOfRange,
    setPage,
    setFilters,
    getPageSearch,
  };
};
