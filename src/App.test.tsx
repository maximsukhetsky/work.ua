import { makeVacancy } from "@test/fixtures";
import { renderWithProviders } from "@test/renderWithProviders";
import { API_BASE_URL, server } from "@test/server";
import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { App } from "./App";

const CARD_FAVORITE_NAME = "Зберегти вакансію «Frontend-розробник»";

// The list and the details page are both cached: open the vacancy from the list
// and save it on the details page
const saveFromDetailsPage = async () => {
  const { user } = renderWithProviders(<App />);

  await user.click(await screen.findByRole("link", { name: "Frontend-розробник" }));
  await user.click(await screen.findByRole("button", { name: "Зберегти" }));

  return user;
};

describe("App", () => {
  it("renders the not found page for an unknown path", () => {
    renderWithProviders(<App />, { route: "/unknown" });

    expect(screen.getByRole("heading", { name: "Сторінку не знайдено" })).toBeInTheDocument();
  });

  it("shows the error fallback instead of a crashed page and reloads on retry", async () => {
    // An invalid date makes Intl.DateTimeFormat throw while the details page renders
    server.use(
      http.get(`${API_BASE_URL}/vacancies/:id`, () =>
        HttpResponse.json(makeVacancy({ publishedAt: "invalid" })),
      ),
    );
    // React logs the caught error; keep the test output clean
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const reload = vi.fn();
    vi.stubGlobal("location", { reload });
    // Runs even when an assertion fails, so the stubs don't leak into other tests
    onTestFinished(() => {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    });

    const { user } = renderWithProviders(<App />, { route: "/vacancies/1" });

    expect(await screen.findByText(/Щось пішло не так/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Спробувати ще" }));

    expect(reload).toHaveBeenCalledOnce();
  });

  it("saves the vacancy on the details page and in the cached list at once", async () => {
    const user = await saveFromDetailsPage();

    // Optimistic: no refetch is needed for the new state
    expect(screen.getByRole("button", { name: "Збережено" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "До списку вакансій" }));

    expect(await screen.findByRole("button", { name: CARD_FAVORITE_NAME })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("rolls the vacancy back on both pages when saving fails", async () => {
    server.use(
      http.post(`${API_BASE_URL}/favorites/:id`, () => new HttpResponse(null, { status: 500 })),
    );

    const user = await saveFromDetailsPage();

    expect(await screen.findByRole("button", { name: "Зберегти" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "До списку вакансій" }));

    expect(await screen.findByRole("button", { name: CARD_FAVORITE_NAME })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});
