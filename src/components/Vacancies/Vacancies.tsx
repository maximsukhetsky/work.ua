import { useGetCitiesQuery } from "@api/cities";
import { Loader } from "@components/UI/Loader/Loader";
import { ALL_CITIES_OPTION } from "@constants/common";
import classNames from "classnames/bind";
import { SearchBarForm } from "./SearchBarForm/SearchBarForm";
import styles from "./Vacancies.module.scss";

const cn = classNames.bind(styles);

export const Vacancies = () => {
  const { data: cityOptions = [ALL_CITIES_OPTION], isLoading } = useGetCitiesQuery();

  return (
    <>
      <h1 className={cn("title")}>Вакансії</h1>
      {isLoading ? (
        <Loader className={cn("loader")} />
      ) : (
        <SearchBarForm cityOptions={cityOptions} />
      )}
    </>
  );
};
