import { describe, expect, it } from "vitest";
import { formDataToSearchParams, searchParamsToVacanciesParams } from "./searchParams";

describe("searchParams", () => {
  it("drops invalid values from the URL and opens the first page by default", () => {
    const searchParams = new URLSearchParams("q=%20react%20&city=abc&salaryFrom=-5&remote=1");

    expect(searchParamsToVacanciesParams(searchParams)).toEqual({
      q: "react",
      city: undefined,
      salaryFrom: undefined,
      remote: 1,
      page: 1,
    });
  });

  it("puts only filled filters into the URL, without page", () => {
    const searchParams = formDataToSearchParams({
      search: " react ",
      cityId: "",
      salaryFrom: "20000",
      isRemote: false,
    });

    expect(searchParams.toString()).toBe("q=react&salaryFrom=20000");
  });
});
