import type { FC } from "react";
import { useGetVacancyQuery } from "@api/vacancies";
import { NotFound } from "@components/NotFound/NotFound";
import { BackLink } from "@components/UI/BackLink/BackLink";
import { Message } from "@components/UI/Message/Message";
import { PageLoader } from "@components/UI/PageLoader/PageLoader";
import { skipToken } from "@reduxjs/toolkit/query/react";
import { parseInteger } from "@utils/parseInteger";
import { useParams } from "react-router";

export const VacancyDetails: FC = () => {
  const { id } = useParams();
  // The id comes from the URL, so it can be anything: only a whole number ≥ 1 is a vacancy id
  const vacancyId = parseInteger(id, 1);

  // A wrong id (/vacancies/abc) is not requested at all
  const { data: vacancy, error, isLoading } = useGetVacancyQuery(vacancyId ?? skipToken);

  const isNotFound = !vacancyId || (error && "status" in error && error.status === 404);

  if (isNotFound) {
    return <NotFound />;
  }

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <>
      <BackLink>До списку вакансій</BackLink>
      {vacancy ? (
        <h1>{vacancy.title}</h1>
      ) : (
        <Message isError>Не вдалося завантажити вакансію. Спробуйте оновити сторінку.</Message>
      )}
    </>
  );
};
