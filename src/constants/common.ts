export const ROUTES = {
  vacancies: "/",
  vacancy: "/vacancies/:id",
} as const;

// The first city option: the "all cities" filter, an empty city param
export const ALL_CITIES_OPTION = { value: "", label: "Усі міста" } as const;
