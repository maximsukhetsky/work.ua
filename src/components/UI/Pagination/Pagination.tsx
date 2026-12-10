import type { FC } from "react";
import { arrowLeftSVG, arrowRightSVG } from "@constants/icons";
import classNames from "classnames/bind";
import { Control } from "./Control/Control";
import { getPageRange, PAGINATION_CONFIG } from "./getPageRange";
import styles from "./Pagination.module.scss";

const cn = classNames.bind(styles);

interface PaginationProps {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: FC<PaginationProps> = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  const handlePrevClick = () => {
    onPageChange(page - 1);
  };

  const handleNextClick = () => {
    onPageChange(page + 1);
  };

  const handlePageClick = (pageNumber: number) => {
    if (pageNumber === page) return;
    onPageChange(pageNumber);
  };

  return (
    <nav className={cn("pagination")} aria-label="Пагінація">
      <Control
        aria-label="Попередня сторінка"
        disabled={page === PAGINATION_CONFIG.firstPage}
        onClick={handlePrevClick}
      >
        {arrowLeftSVG}
      </Control>
      {getPageRange(page, pages).map((pageNumber) => (
        <Control
          key={pageNumber}
          aria-current={pageNumber === page ? "page" : undefined}
          onClick={() => handlePageClick(pageNumber)}
        >
          {pageNumber}
        </Control>
      ))}
      <Control aria-label="Наступна сторінка" disabled={page === pages} onClick={handleNextClick}>
        {arrowRightSVG}
      </Control>
    </nav>
  );
};
