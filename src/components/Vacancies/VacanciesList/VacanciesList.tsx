import type { Vacancy } from "@models/vacancy";
import classNames from "classnames/bind";
import { VacancyCard } from "./VacancyCard/VacancyCard";
import styles from "./VacanciesList.module.scss";

const cn = classNames.bind(styles);

interface VacanciesListProps {
  vacancies: Vacancy[];
  isError: boolean;
}

export const VacanciesList = ({ vacancies, isError }: VacanciesListProps) => {
  if (isError) {
    return (
      <p className={cn("message", "message--error")}>
        Не вдалося завантажити вакансії. Спробуйте оновити сторінку.
      </p>
    );
  }

  if (!vacancies.length) {
    return <p className={cn("message")}>За вашим запитом вакансій не знайдено.</p>;
  }

  return (
    <ul className={cn("vacancies-list")}>
      {vacancies.map((vacancy) => (
        <VacancyCard key={vacancy.id} vacancy={vacancy} />
      ))}
    </ul>
  );
};
