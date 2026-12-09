import type { FC } from "react";
import { ROUTES } from "@constants/common";
import classNames from "classnames/bind";
import { Link } from "react-router";
import styles from "./NotFound.module.scss";

const cn = classNames.bind(styles);

export const NotFound: FC = () => {
  return (
    <section className={cn("not-found")}>
      <p className={cn("code")}>404</p>
      <h1 className={cn("title")}>Сторінку не знайдено</h1>
      <p className={cn("text")}>
        Можливо, її видалили або посилання містить помилку. Перегляньте актуальні вакансії.
      </p>
      <Link className={cn("link")} to={ROUTES.vacancies}>
        До списку вакансій
      </Link>
    </section>
  );
};
