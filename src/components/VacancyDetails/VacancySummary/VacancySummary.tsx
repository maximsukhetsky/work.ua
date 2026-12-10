import type { FC } from "react";
import { mapPinSVG } from "@constants/icons";
import type { Vacancy } from "@models/vacancy";
import { formatLocation, formatPublishedDate, formatSalary } from "@utils/vacancies";
import classNames from "classnames/bind";
import styles from "./VacancySummary.module.scss";

const cn = classNames.bind(styles);

type VacancySummaryProps = Pick<Vacancy, "city" | "remote" | "salary" | "publishedAt">;

export const VacancySummary: FC<VacancySummaryProps> = ({ city, remote, salary, publishedAt }) => {
  const location = formatLocation(city, remote);
  const salaryText = formatSalary(salary);

  return (
    <dl className={cn("vacancy-summary")}>
      {location && (
        <div className={cn("item")}>
          <dt className={cn("label")}>Місто</dt>
          <dd className={cn("value", "value--location")}>
            {mapPinSVG}
            {location}
          </dd>
        </div>
      )}
      {salaryText && (
        <div className={cn("item")}>
          <dt className={cn("label")}>Зарплата</dt>
          <dd className={cn("value")}>{salaryText}</dd>
        </div>
      )}
      <div className={cn("item")}>
        <dt className={cn("label")}>Опубліковано</dt>
        <dd className={cn("value")}>
          <time dateTime={publishedAt}>{formatPublishedDate(publishedAt)}</time>
        </dd>
      </div>
    </dl>
  );
};
