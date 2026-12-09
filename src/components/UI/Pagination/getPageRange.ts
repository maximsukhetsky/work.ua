export const PAGINATION_CONFIG = {
  firstPage: 1,
  visiblePages: 4,
  pagesBeforeCurrent: 1,
} as const;

export const getPageRange = (page: number, pages: number) => {
  const count = Math.min(PAGINATION_CONFIG.visiblePages, pages);
  // The range starts before the current page but never leaves 1…pages
  const lastStart = pages - count + 1;
  const start = Math.max(
    PAGINATION_CONFIG.firstPage,
    Math.min(page - PAGINATION_CONFIG.pagesBeforeCurrent, lastStart),
  );

  return Array.from({ length: count }, (_, index) => start + index);
};
