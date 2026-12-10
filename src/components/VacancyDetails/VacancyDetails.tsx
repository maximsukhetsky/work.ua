import type { FC } from "react";
import { useGetVacancyQuery } from "@api/vacancies";
import { NotFound } from "@components/NotFound/NotFound";
import { BackLink } from "@components/UI/BackLink/BackLink";
import { Loader } from "@components/UI/Loader/Loader";
import { skipToken } from "@reduxjs/toolkit/query/react";
import classNames from "classnames/bind";
import { useParams } from "react-router";
import styles from "./VacancyDetails.module.scss";

const cn = classNames.bind(styles);

// The id comes from the URL, so it can be anything: only a whole number ≥ 1 is a vacancy id
const parseVacancyId = (id: string | undefined) => {
  const number = Number(id);

  return Number.isInteger(number) && number >= 1 ? number : undefined;
};

export const VacancyDetails: FC = () => {
  const { id } = useParams();
  const vacancyId = parseVacancyId(id);

  // A wrong id (/vacancies/abc) is not requested at all
  const { data: vacancy, error, isLoading } = useGetVacancyQuery(vacancyId ?? skipToken);

  const isNotFound = !vacancyId || (error && "status" in error && error.status === 404);

  if (isNotFound) {
    return <NotFound />;
  }

  if (isLoading) {
    return (
      <div className={cn("page-loader")}>
        <Loader />
      </div>
    );
  }

  return (
    <>
      <BackLink>До списку вакансій</BackLink>
      {vacancy ? (
        <h1>{vacancy.title}</h1>
      ) : (
        <p className={cn("message")}>
          Не вдалося завантажити вакансію. Спробуйте оновити сторінку.
        </p>
      )}
    </>
  );
};
