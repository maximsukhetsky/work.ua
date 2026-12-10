import type { FC } from "react";
import { useToggleFavoriteMutation } from "@api/vacancies";
import { CompanyLogo } from "@components/UI/CompanyLogo/CompanyLogo";
import { FavoriteButton } from "@components/UI/FavoriteButton/FavoriteButton";
import { Tag } from "@components/UI/Tag/Tag";
import { VacancyBadges } from "@components/UI/VacancyCommon/VacancyBadges/VacancyBadges";
import { ROUTES } from "@constants/common";
import type { Vacancy } from "@models/vacancy";
import classNames from "classnames/bind";
import { generatePath, Link, useLocation } from "react-router";
import { formatPublishedAt } from "./formatPublishedAt";
import { VacancyMeta } from "./VacancyMeta/VacancyMeta";
import styles from "./VacancyCard.module.scss";

const cn = classNames.bind(styles);

interface VacancyCardProps {
  vacancy: Vacancy;
}

export const VacancyCard: FC<VacancyCardProps> = ({ vacancy }) => {
  const [toggleFavorite] = useToggleFavoriteMutation();
  const location = useLocation();

  const {
    id,
    title,
    company,
    city,
    salary,
    remote,
    tags,
    publishedAt,
    isHot,
    isClosed,
    isFavorite,
  } = vacancy;

  const handleFavoriteToggle = () => {
    void toggleFavorite({ id, isFavorite: !isFavorite });
  };

  return (
    // The card is an item of the vacancies list (ul), so its root is li
    <li className={cn("vacancy-card")}>
      <CompanyLogo
        isMuted={isClosed}
        name={company.name}
        logo={company.logo}
        className={cn("logo")}
      />
      {/* Separate grid cells on mobile (badges go under the header); one row on desktop */}
      <div className={cn("title-row")}>
        <h2 className={cn("title", { "title--closed": isClosed })}>
          <Link
            to={generatePath(ROUTES.vacancy, { id: String(id) })}
            state={{ listSearch: location.search }}
            className={cn("link")}
          >
            {title}
          </Link>
        </h2>
        <VacancyBadges isHot={isHot} isClosed={isClosed} className={cn("badges")} />
      </div>
      <p className={cn("company")}>{company.name}</p>
      <FavoriteButton
        className={cn("favorite")}
        isFavorite={vacancy.isFavorite}
        onClick={handleFavoriteToggle}
        aria-label={`Зберегти вакансію «${title}»`}
      />
      <VacancyMeta city={city} remote={remote} salary={salary} className={cn("meta")} />
      {tags.length > 0 && (
        <div className={cn("tags")}>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
      <time className={cn("date")} dateTime={publishedAt}>
        {formatPublishedAt(publishedAt)}
      </time>
    </li>
  );
};
