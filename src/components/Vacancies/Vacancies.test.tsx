import { makeVacanciesResponse, makeVacancy } from "@test/fixtures";
import { renderWithProviders } from "@test/renderWithProviders";
import { API_BASE_URL, server } from "@test/server";
import { screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { Vacancies } from "./Vacancies";

describe("Vacancies", () => {
  it("shows the loader, then the vacancies", async () => {
    renderWithProviders(<Vacancies />);

    expect(screen.getByRole("status", { name: "Завантаження" })).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "Frontend-розробник" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Продавець-консультант" })).toBeInTheDocument();
  });

  it("shows an error when the request fails", async () => {
    server.use(
      http.get(`${API_BASE_URL}/vacancies`, () => new HttpResponse(null, { status: 500 })),
    );

    renderWithProviders(<Vacancies />);

    expect(
      await screen.findByText("Не вдалося завантажити вакансії. Спробуйте оновити сторінку."),
    ).toBeInTheDocument();
  });

  it("shows a message when nothing is found", async () => {
    server.use(
      http.get(`${API_BASE_URL}/vacancies`, () => HttpResponse.json(makeVacanciesResponse([]))),
    );

    renderWithProviders(<Vacancies />);

    expect(await screen.findByText("За вашим запитом вакансій не знайдено.")).toBeInTheDocument();
  });

  it("opens the first page after a new search", async () => {
    const requestedUrls: URL[] = [];

    server.use(
      http.get(`${API_BASE_URL}/vacancies`, ({ request }) => {
        const url = new URL(request.url);
        requestedUrls.push(url);
        const page = Number(url.searchParams.get("page") ?? 1);

        return HttpResponse.json(
          makeVacanciesResponse([makeVacancy()], { page, pages: 3, total: 30 }),
        );
      }),
    );

    const { user } = renderWithProviders(<Vacancies />, { route: "/?page=2" });
    const pagination = await screen.findByRole("navigation", { name: "Пагінація" });
    expect(within(pagination).getByRole("button", { current: "page" })).toHaveTextContent("2");

    await user.type(screen.getByRole("searchbox", { name: "Посада або компанія" }), "react");
    await user.click(screen.getByRole("button", { name: "Знайти" }));

    expect(await within(pagination).findByRole("button", { current: "page" })).toHaveTextContent(
      "1",
    );
    const lastUrl = requestedUrls.at(-1);
    expect(lastUrl?.searchParams.get("q")).toBe("react");
    expect(lastUrl?.searchParams.get("page")).toBe("1");
  });
});
