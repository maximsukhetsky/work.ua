import { useGetVacancyQuery, useToggleFavoriteMutation } from "@api/vacancies";
import { NotFound } from "@components/NotFound/NotFound";
import { BackLink } from "@components/UI/BackLink/BackLink";
import { Message } from "@components/UI/Message/Message";
import { PageLoader } from "@components/UI/PageLoader/PageLoader";
import { VacancyTags } from "@components/UI/VacancyCommon/VacancyTags/VacancyTags";
import { skipToken } from "@reduxjs/toolkit/query/react";
import { parseInteger } from "@utils/common";
import classNames from "classnames/bind";
import { useParams } from "react-router";
import { VacancyDescription } from "./VacancyDescription/VacancyDescription";
import { VacancyHeader } from "./VacancyHeader/VacancyHeader";
import { VacancySummary } from "./VacancySummary/VacancySummary";
import styles from "./VacancyDetails.module.scss";

const cn = classNames.bind(styles);

export const VacancyDetails = () => {
  const { id } = useParams();
  const vacancyId = parseInteger(id, 1);

  // A wrong id (/vacancies/abc) is not requested at all
  const { data: vacancy, error, isFetching, refetch } = useGetVacancyQuery(vacancyId ?? skipToken);
  const [toggleFavorite] = useToggleFavoriteMutation();

  const isNotFound = !vacancyId || (error && "status" in error && error.status === 404);

  if (isNotFound) {
    return <NotFound />;
  }

  if (isFetching && !vacancy) {
    return <PageLoader />;
  }

  const handleFavoriteToggle = () => {
    if (!vacancy) return;
    void toggleFavorite({ id: vacancy.id, isFavorite: !vacancy.isFavorite });
  };

  const handleRetry = () => {
    void refetch();
  };

  return (
    <>
      <BackLink className={cn("back-link")}>До списку вакансій</BackLink>
      {vacancy ? (
        <article className={cn("vacancy-details")}>
          <VacancyHeader
            title={vacancy.title}
            company={vacancy.company}
            isHot={vacancy.isHot}
            isClosed={vacancy.isClosed}
            isFavorite={vacancy.isFavorite}
            onFavoriteToggle={handleFavoriteToggle}
          />
          <hr className={cn("divider")} />
          <VacancySummary
            city={vacancy.city}
            remote={vacancy.remote}
            salary={vacancy.salary}
            publishedAt={vacancy.publishedAt}
          />
          <VacancyTags tags={vacancy.tags} />
          <hr className={cn("divider")} />
          <VacancyDescription description={vacancy.description} />
        </article>
      ) : (
        <Message isError onRetry={handleRetry}>
          Не вдалося завантажити вакансію.
        </Message>
      )}
    </>
  );
};
