import { baseApi } from "@api";
import { ALL_CITIES_OPTION } from "@constants/common";
import type { City } from "@models/city";
import type { SelectOption } from "@models/common";

const citiesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCities: build.query<SelectOption[], void>({
      query: () => ({ url: "cities" }),
      transformResponse: (cities: City[]) => [
        ALL_CITIES_OPTION,
        ...cities.map(({ id, name }) => ({ value: String(id), label: name })),
      ],
      // Fetched once per session
      keepUnusedDataFor: Infinity,
    }),
  }),
});

export const { useGetCitiesQuery } = citiesApi;
