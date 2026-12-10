import { useGetCitiesQuery } from "@api/cities";
import { Loader } from "@components/UI/Loader/Loader";
import { Pagination } from "@components/UI/Pagination/Pagination";
import { ALL_CITIES_OPTION } from "@constants/common";
import classNames from "classnames/bind";
import { Navigate } from "react-router";
import { Heading } from "./Heading/Heading";
import { SearchBarForm } from "./SearchBarForm/SearchBarForm";
import { useVacanciesPage } from "./useVacanciesPage";
import { VacanciesList } from "./VacanciesList/VacanciesList";
import styles from "./Vacancies.module.scss";

const cn = classNames.bind(styles);

export const Vacancies = () => {
  const citiesQuery = useGetCitiesQuery();
  const vacanciesPage = useVacanciesPage();

  const handlePageChange = (page: number) => {
    vacanciesPage.setPage(page);
    window.scrollTo(0, 0);
  };

  if (citiesQuery.isLoading || vacanciesPage.isLoading || vacanciesPage.isPageOutOfRange) {
    return (
      <div className={cn("page-loader")}>
        {/* replace keeps the wrong page out of the browser history */}
        {vacanciesPage.isPageOutOfRange && (
          <Navigate replace to={{ search: vacanciesPage.getPageSearch(vacanciesPage.lastPage) }} />
        )}
        <Loader />
      </div>
    );
  }

  return (
    <>
      <Heading totalVacancies={vacanciesPage.data?.total ?? 0} />
      <SearchBarForm cities={citiesQuery.data ?? [ALL_CITIES_OPTION]} />
      <VacanciesList
        vacancies={vacanciesPage.data?.items ?? []}
        isLoading={vacanciesPage.isPageSwitching}
        isError={vacanciesPage.isError}
      />
      {vacanciesPage.data && (
        <Pagination
          page={vacanciesPage.page}
          pages={vacanciesPage.data.pages}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
};
