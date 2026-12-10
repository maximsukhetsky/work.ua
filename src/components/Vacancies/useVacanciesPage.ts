import { useGetVacanciesQuery } from "@api/vacancies";
import type { SearchFormData } from "@models/searchForm";
import { useSearchParams } from "react-router";
import {
  formDataToSearchParams,
  searchParamsToFormData,
  searchParamsToVacanciesParams,
} from "./searchParams";

export const useVacanciesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = searchParamsToVacanciesParams(searchParams);
  const formData = searchParamsToFormData(searchParams);

  // The filters in the URL without page, in one normalized form
  const filtersKey = formDataToSearchParams(formData).toString();

  const { data, currentData, isLoading, isFetching, isError, refetch } =
    useGetVacanciesQuery(params);

  // ?page=100 with 4 pages. Judged by the response, so it stays true until the last page arrives
  const lastPage = Math.max(data?.pages ?? 1, 1);
  const isPageOutOfRange = (data?.page ?? 1) > lastPage;

  const setPage = (page: number) => {
    setSearchParams((prevSearchParams) => {
      prevSearchParams.set("page", String(page));
      return prevSearchParams;
    });
  };

  // A new search drops page; the same search adds no history entry
  const setFilters = (nextFormData: SearchFormData) => {
    const nextSearchParams = formDataToSearchParams(nextFormData);

    if (nextSearchParams.toString() !== filtersKey) {
      setSearchParams(nextSearchParams);
    }
  };

  const getPageSearch = (page: number) => {
    const pageSearchParams = new URLSearchParams(searchParams);
    pageSearchParams.set("page", String(page));

    return `?${pageSearchParams.toString()}`;
  };

  return {
    data,
    page: params.page,
    formData,
    filtersKey,
    lastPage,
    isLoading,
    isError,
    // The previous list stays dimmed while the next one loads
    isListUpdating: isFetching && !currentData,
    isPageOutOfRange,
    setPage,
    retry: () => {
      void refetch();
    },
    setFilters,
    getPageSearch,
  };
};
