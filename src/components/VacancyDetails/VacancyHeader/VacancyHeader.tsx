import type { FC } from "react";
import { CompanyLogo } from "@components/UI/CompanyLogo/CompanyLogo";
import { FavoriteButton } from "@components/UI/FavoriteButton/FavoriteButton";
import { VacancyBadges } from "@components/UI/VacancyCommon/VacancyBadges/VacancyBadges";
import type { Vacancy } from "@models/vacancy";
import classNames from "classnames/bind";
import styles from "./VacancyHeader.module.scss";

const cn = classNames.bind(styles);

type VacancyHeaderProps = Pick<
  Vacancy,
  "title" | "company" | "isHot" | "isClosed" | "isFavorite"
> & {
  onFavoriteToggle: () => void;
};

export const VacancyHeader: FC<VacancyHeaderProps> = ({
  title,
  company,
  isHot,
  isClosed,
  isFavorite,
  onFavoriteToggle,
}) => {
  return (
    <header className={cn("vacancy-header")}>
      <div className={cn("heading-row")}>
        <CompanyLogo
          name={company.name}
          logo={company.logo}
          isMuted={isClosed}
          className={cn("logo")}
        />
        <div className={cn("heading")}>
          <h1 className={cn("title", { "title--closed": isClosed })}>{title}</h1>
          <p className={cn("company")}>{company.name}</p>
          <VacancyBadges isHot={isHot} isClosed={isClosed} size="md" />
        </div>
      </div>
      <FavoriteButton
        hasLabel
        isFavorite={isFavorite}
        onClick={onFavoriteToggle}
        className={cn("favorite")}
      />
    </header>
  );
};
