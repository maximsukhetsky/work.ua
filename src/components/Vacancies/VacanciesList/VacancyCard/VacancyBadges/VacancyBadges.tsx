import type { FC } from "react";
import { Badge } from "@components/UI/Badge/Badge";
import classNames from "classnames/bind";
import styles from "./VacancyBadges.module.scss";

const cn = classNames.bind(styles);

interface VacancyBadgesProps {
  isHot: boolean;
  isClosed: boolean;
  className?: string;
}

// Hot and closed badges; nothing when the vacancy is neither
export const VacancyBadges: FC<VacancyBadgesProps> = ({ isHot, isClosed, className }) => {
  if (!isHot && !isClosed) {
    return null;
  }

  return (
    <div className={cn("vacancy-badges", className)}>
      {isHot && <Badge isHot>Гаряча</Badge>}
      {isClosed && <Badge isClosed>Вакансію закрито</Badge>}
    </div>
  );
};
