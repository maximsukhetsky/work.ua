import type { ReactElement } from "react";
import { makeStore } from "@store";
import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";

// Renders with a fresh store (an empty RTK Query cache) and a router at the given URL
export const renderWithProviders = (ui: ReactElement, { route = "/" } = {}) => {
  const user = userEvent.setup();

  return {
    user,
    ...render(
      <Provider store={makeStore()}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>,
    ),
  };
};
