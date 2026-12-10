import type { FC } from "react";
import { mapPinSVG } from "@constants/icons";
import type { City } from "@models/city";
import type { Salary } from "@models/vacancy";
import { formatLocation, formatSalary } from "@utils/vacancies";
import classNames from "classnames/bind";
import styles from "./VacancyMeta.module.scss";

const cn = classNames.bind(styles);

interface VacancyMetaProps {
  city: City | null;
  remote: boolean;
  salary: Salary | null;
  className?: string;
}

// Location and salary of a vacancy; nothing when both are missing
export const VacancyMeta: FC<VacancyMetaProps> = ({ city, remote, salary, className }) => {
  const place = formatLocation(city, remote);
  const salaryText = formatSalary(salary);

  if (!place && !salaryText) {
    return null;
  }

  return (
    <div className={cn("vacancy-meta", className)}>
      {place && (
        <p className={cn("location")}>
          {mapPinSVG}
          {place}
        </p>
      )}
      {salaryText && <p className={cn("salary")}>{salaryText}</p>}
    </div>
  );
};
