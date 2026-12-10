import { renderWithProviders } from "@test/renderWithProviders";
import { API_BASE_URL, server } from "@test/server";
import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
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
