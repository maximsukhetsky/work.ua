import { makeStore } from "@store";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  // The vacancies page shows only the loader until its requests finish,
  // so a page without requests is checked here
  it("renders the not found page for an unknown path", () => {
    render(
      <Provider store={makeStore()}>
        <MemoryRouter initialEntries={["/unknown"]}>
          <App />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByRole("heading", { name: "Сторінку не знайдено" })).toBeInTheDocument();
  });
});
