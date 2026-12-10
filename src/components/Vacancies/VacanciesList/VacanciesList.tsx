import { Loader } from "@components/UI/Loader/Loader";
import { Message } from "@components/UI/Message/Message";
import type { Vacancy } from "@models/vacancy";
import classNames from "classnames/bind";
import { VacancyCard } from "./VacancyCard/VacancyCard";
import styles from "./VacanciesList.module.scss";

const cn = classNames.bind(styles);

interface VacanciesListProps {
  vacancies: Vacancy[];
  isLoading: boolean;
  isError: boolean;
}

export const VacanciesList = ({ vacancies, isLoading, isError }: VacanciesListProps) => {
  const getContent = () => {
    if (isError) {
      return (
        <Message isError>Не вдалося завантажити вакансії. Спробуйте оновити сторінку.</Message>
      );
    }

    if (!vacancies.length) {
      return <Message>За вашим запитом вакансій не знайдено.</Message>;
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
