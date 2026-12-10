import { baseApi } from "@api";
import { ALL_CITIES_OPTION } from "@constants/common";
import type { City } from "@models/city";
import type { SelectOption } from "@models/common";

export const citiesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Cached as ready Select options: "all cities" first, then cities by id
    getCities: build.query<SelectOption[], void>({
      query: () => ({ url: "cities" }),
      transformResponse: (cities: City[]) => [
        ALL_CITIES_OPTION,
        ...cities.map(({ id, name }) => ({ value: String(id), label: name })),
      ],
      // The city list rarely changes: fetch it once per session, not after every unmount
      keepUnusedDataFor: Infinity,
    }),
  }),
});

export const { useGetCitiesQuery } = citiesApi;
