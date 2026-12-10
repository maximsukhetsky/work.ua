import { makeVacancy } from "@test/fixtures";
import { renderWithProviders } from "@test/renderWithProviders";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VacancyCard } from "./VacancyCard";

describe("VacancyCard", () => {
  it("shows the company letter and no location or salary when they are missing", () => {
    renderWithProviders(
      <VacancyCard
        vacancy={makeVacancy({
          company: { name: "Студія Піксель", logo: null },
          city: null,
          remote: false,
          salary: null,
        })}
      />,
    );

    expect(screen.getByText("С")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByText("Київ")).not.toBeInTheDocument();
    expect(screen.queryByText(/грн/)).not.toBeInTheDocument();
  });

  it("marks hot and closed vacancies", () => {
    renderWithProviders(<VacancyCard vacancy={makeVacancy({ isHot: true, isClosed: true })} />);

    expect(screen.getByText("Гаряча")).toBeInTheDocument();
    expect(screen.getByText("Вакансію закрито")).toBeInTheDocument();
  });
});
