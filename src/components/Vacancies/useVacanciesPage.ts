import { useGetVacanciesQuery } from "@api/vacancies";
import { useSearchParams } from "react-router";
import { searchParamsToVacanciesParams } from "./searchParamsToVacanciesParams";

// Ties the URL to the vacancies request: reads the params, requests the page, changes it
export const useVacanciesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = searchParamsToVacanciesParams(searchParams);

  const { data, currentData, isLoading, isFetching, isError } = useGetVacanciesQuery(params);
  const pagesCount = data?.pages ?? 1;

  // ?page=100 typed by hand while there are 4 pages; no results still have page 1.
  // Judged by the response itself (its page vs its pages), so it stays true after the redirect
  // until the last page arrives: the page loader covers the whole switch, with no empty list
  const lastPage = Math.max(pagesCount);
  const isPageOutOfRange = pagesCount > lastPage;

  // Updater form keeps the other params (filters) in the URL
  const setPage = (page: number) => {
    setSearchParams((prevSearchParams) => {
      prevSearchParams.set("page", String(page));
      return prevSearchParams;
    });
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
    lastPage,
    isLoading,
    isError,
    // Another page is loading: the previous one stays dimmed, so the page height doesn't jump
    isPageSwitching: isFetching && !currentData,
    isPageOutOfRange,
    setPage,
    getPageSearch,
  };
};
