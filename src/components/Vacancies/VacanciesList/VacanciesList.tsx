import { Loader } from "@components/UI/Loader/Loader";
import type { Vacancy } from "@models/vacancy";
import classNames from "classnames/bind";
import { VacancyCard } from "./VacancyCard/VacancyCard";
import styles from "./VacanciesList.module.scss";

const cn = classNames.bind(styles);

interface VacanciesListProps {
  vacancies: Vacancy[];
  isLoading: boolean; // another page is loading: the current content is dimmed under the loader
  isError: boolean;
}

export const VacanciesList = ({ vacancies, isLoading, isError }: VacanciesListProps) => {
  const getContent = () => {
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

  return (
    <div className={cn("list", { "list--loading": isLoading })}>
      {getContent()}
      {isLoading && (
        <div className={cn("list-overlay")}>
          <Loader className={cn("list-loader")} />
        </div>
      )}
    </div>
  );
};
