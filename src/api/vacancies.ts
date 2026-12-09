import { baseApi } from "@api";
import type { VacanciesParams, VacanciesResponse } from "@models/vacancy";

export const vacanciesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Params match the API query string as is; fetchBaseQuery drops undefined values
    getVacancies: build.query<VacanciesResponse, VacanciesParams>({
      query: (params) => ({ url: "vacancies", params }),
    }),
  }),
});

export const { useGetVacanciesQuery } = vacanciesApi;
