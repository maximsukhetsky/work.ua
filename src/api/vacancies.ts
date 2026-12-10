import { baseApi } from "@api";
import type { VacanciesParams, VacanciesResponse } from "@models/vacancy";

export const vacanciesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Params match the API query string as is; fetchBaseQuery drops undefined values.
    // Optional (| void), so the first page without filters is requested as useGetVacanciesQuery()
    getVacancies: build.query<VacanciesResponse, VacanciesParams | void>({
      query: (params) => ({ url: "vacancies", params: params ?? {} }),
    }),
  }),
});

export const { useGetVacanciesQuery } = vacanciesApi;
