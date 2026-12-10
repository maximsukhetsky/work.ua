import { baseApi } from "@api";
import type { VacanciesParams, VacanciesResponse, Vacancy } from "@models/vacancy";

const vacanciesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // | void: the first page without filters is requested as useGetVacanciesQuery()
    getVacancies: build.query<VacanciesResponse, VacanciesParams | void>({
      query: (params) => ({ url: "vacancies", params: params ?? {} }),
      providesTags: ["Vacancies"],
    }),
    // The same tag type with the id: invalidateTags(["Vacancies"]) refetches the details too
    getVacancy: build.query<Vacancy, number>({
      query: (id) => `vacancies/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Vacancies", id }],
    }),
    // isFavorite is the new state: true saves the vacancy, false removes it
    toggleFavorite: build.mutation<void, { id: number; isFavorite: boolean }>({
      query: ({ id, isFavorite }) => ({
        url: `favorites/${id}`,
        method: isFavorite ? "POST" : "DELETE",
      }),
      // Optimistic update in every cached list and on the vacancy page.
      // lifecycle isn't destructured: getState is a method, and unbound-method rejects taking it out
      onQueryStarted({ id, isFavorite }, lifecycle) {
        const listPatches = vacanciesApi.util
          .selectCachedArgsForQuery(lifecycle.getState(), "getVacancies")
          .map((params) =>
            lifecycle.dispatch(
              vacanciesApi.util.updateQueryData("getVacancies", params, (draft) => {
                const vacancy = draft.items.find((item) => item.id === id);

                if (vacancy) {
                  vacancy.isFavorite = isFavorite;
                }
              }),
            ),
          );

        const detailsPatch = lifecycle.dispatch(
          vacanciesApi.util.updateQueryData("getVacancy", id, (draft) => {
            draft.isFavorite = isFavorite;
          }),
        );

        const patches = [...listPatches, detailsPatch];

        lifecycle.queryFulfilled.catch(() => {
          // Skipped when a newer click has already changed the list, so it can't overwrite that click
          patches.forEach((patch) => patch.undo({ ifUnchanged: true }));
          lifecycle.dispatch(vacanciesApi.util.invalidateTags(["Vacancies"]));
        });
      },
    }),
  }),
});

export const { useGetVacanciesQuery, useGetVacancyQuery, useToggleFavoriteMutation } = vacanciesApi;
