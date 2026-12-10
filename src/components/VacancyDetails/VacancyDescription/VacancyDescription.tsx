import type { FC } from "react";
import classNames from "classnames/bind";
import styles from "./VacancyDescription.module.scss";

const cn = classNames.bind(styles);

interface VacancyDescriptionProps {
  description: string;
}

export const VacancyDescription: FC<VacancyDescriptionProps> = ({ description }) => {
  const paragraphs = description.split("\n").filter((paragraph) => paragraph.trim());

  return (
    <section className={cn("vacancy-description")}>
      <h2 className={cn("title")}>Опис вакансії</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className={cn("paragraph")}>
          {paragraph}
        </p>
      ))}
    </section>
  );
};
