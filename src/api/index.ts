import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Endpoints are added per domain with baseApi.injectEndpoints
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.API_BASE_URL }),
  endpoints: () => ({}),
});
