import { useGetCitiesQuery } from "@api/cities";
import { useGetVacanciesQuery } from "@api/vacancies";
import { Loader } from "@components/UI/Loader/Loader";
import { ALL_CITIES_OPTION } from "@constants/common";
import classNames from "classnames/bind";
import { Heading } from "./Heading/Heading";
import { SearchBarForm } from "./SearchBarForm/SearchBarForm";
import { VacanciesList } from "./VacanciesList/VacanciesList";
import styles from "./Vacancies.module.scss";

const cn = classNames.bind(styles);

export const Vacancies = () => {
  const vacanciesQuery = useGetVacanciesQuery();
  const citiesQuery = useGetCitiesQuery();

  const isLoading = citiesQuery.isLoading || vacanciesQuery.isLoading;

  const cities = citiesQuery.data ?? [ALL_CITIES_OPTION];
  const vacancies = vacanciesQuery.data?.items ?? [];

  if (isLoading) {
    return (
      <div className={cn("page-loader")}>
        <Loader />
      </div>
    );
  }

  return (
    <>
      <Heading totalVacancies={vacanciesQuery.data?.total ?? 0} />
      <SearchBarForm cities={cities} />
      <VacanciesList vacancies={vacancies} isError={vacanciesQuery.isError} />
    </>
  );
};
