import type { FC } from "react";
import { mapPinSVG } from "@constants/icons";
import type { City } from "@models/city";
import type { Salary } from "@models/vacancy";
import classNames from "classnames/bind";
import { formatSalary } from "./formatSalary";
import styles from "./VacancyMeta.module.scss";

const cn = classNames.bind(styles);

// "Київ · Віддалено", "Київ", "Віддалено" or null when neither is known
const getPlace = (city: City | null, remote: boolean) => {
  if (city && remote) {
    return `${city.name} · Віддалено`;
  }

  if (city) {
    return city.name;
  }

  return remote ? "Віддалено" : null;
};

interface VacancyMetaProps {
  city: City | null;
  remote: boolean;
  salary: Salary | null;
  className?: string;
}

// Location and salary of a vacancy; nothing when both are missing
export const VacancyMeta: FC<VacancyMetaProps> = ({ city, remote, salary, className }) => {
  const place = getPlace(city, remote);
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
