import type { FC, ReactNode } from "react";
import { ROUTES } from "@constants/common";
import { arrowLeftSVG } from "@constants/icons";
import classNames from "classnames/bind";
import { Link, useLocation } from "react-router";
import styles from "./BackLink.module.scss";

const cn = classNames.bind(styles);

// The vacancy card passes the list's search params in Link state: { listSearch: "?q=...&page=2" }.
// A direct visit has no state, so the link falls back to the unfiltered list.
const getListSearch = (state: unknown): string => {
  if (
    typeof state === "object" &&
    state !== null &&
    "listSearch" in state &&
    typeof state.listSearch === "string"
  ) {
    return state.listSearch;
  }

  return "";
};

interface BackLinkProps {
  children: ReactNode;
  className?: string;
}

export const BackLink: FC<BackLinkProps> = ({ children, className }) => {
  const location = useLocation();
  const search = getListSearch(location.state);

  return (
    <Link className={cn("back-link", className)} to={{ pathname: ROUTES.vacancies, search }}>
      {arrowLeftSVG}
      {children}
    </Link>
  );
};
