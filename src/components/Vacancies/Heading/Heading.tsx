import type { FC } from "react";
import classNames from "classnames/bind";
import styles from "./Heading.module.scss";

const cn = classNames.bind(styles);

const pluralRules = new Intl.PluralRules("uk");
const VACANCY_TITLE_FORMS: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: "вакансію",
  few: "вакансії",
};

interface HeadingProps {
  totalVacancies: number;
}

export const Heading: FC<HeadingProps> = ({ totalVacancies }) => {
  const vacanciesPluralWord = VACANCY_TITLE_FORMS[pluralRules.select(totalVacancies)] ?? "вакансій";

  return (
    <h1 className={cn("heading")}>
      Знайдено {totalVacancies} {vacanciesPluralWord}
    </h1>
  );
};
