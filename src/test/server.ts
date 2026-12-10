import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { makeVacanciesResponse, makeVacancy } from "./fixtures";

// Must match TEST_API_BASE_URL in vite.config.ts
export const API_BASE_URL = "https://api.test";

export const VACANCIES = [
  makeVacancy({ id: 1, title: "Frontend-розробник" }),
  makeVacancy({ id: 2, title: "Продавець-консультант" }),
];

// The default API: a test overrides a response with server.use(...)
export const server = setupServer(
  http.get(`${API_BASE_URL}/vacancies`, () => HttpResponse.json(makeVacanciesResponse(VACANCIES))),
  http.get(`${API_BASE_URL}/vacancies/:id`, ({ params }) => {
    const vacancy = VACANCIES.find(({ id }) => String(id) === params.id);

    return vacancy ? HttpResponse.json(vacancy) : new HttpResponse(null, { status: 404 });
  }),
  http.get(`${API_BASE_URL}/cities`, () => HttpResponse.json([{ id: 1, name: "Київ" }])),
  http.post(`${API_BASE_URL}/favorites/:id`, () => new HttpResponse(null, { status: 204 })),
  http.delete(`${API_BASE_URL}/favorites/:id`, () => new HttpResponse(null, { status: 204 })),
);
