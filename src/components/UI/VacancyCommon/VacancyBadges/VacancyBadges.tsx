import type { ComponentProps, FC } from "react";
import { Badge } from "@components/UI/Badge/Badge";
import classNames from "classnames/bind";
import styles from "./VacancyBadges.module.scss";

const cn = classNames.bind(styles);

interface VacancyBadgesProps {
  isHot: boolean;
  isClosed: boolean;
  size?: ComponentProps<typeof Badge>["size"];
  className?: string;
}

// Hot and closed badges; nothing when the vacancy is neither
export const VacancyBadges: FC<VacancyBadgesProps> = ({ isHot, isClosed, size, className }) => {
  if (!isHot && !isClosed) {
    return null;
  }

  return (
    <div className={cn("vacancy-badges", className)}>
      {isHot && (
        <Badge isHot size={size}>
          Гаряча
        </Badge>
      )}
      {isClosed && (
        <Badge isClosed size={size}>
          Вакансію закрито
        </Badge>
      )}
    </div>
  );
};
