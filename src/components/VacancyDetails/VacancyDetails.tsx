import type { FC } from "react";
import { BackLink } from "@components/UI/BackLink/BackLink";

export const VacancyDetails: FC = () => {
  return (
    <>
      <BackLink>До списку вакансій</BackLink>
      <h1>Вакансія</h1>
    </>
  );
};
