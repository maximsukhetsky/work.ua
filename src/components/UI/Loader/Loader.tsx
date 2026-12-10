import type { FC } from "react";
import classNames from "classnames/bind";
import styles from "./Loader.module.scss";

const cn = classNames.bind(styles);

// Must match $dots-count in Loader.module.scss
const DOTS_COUNT = 8;
const DOTS = Array.from({ length: DOTS_COUNT }, (_, index) => index);

interface LoaderProps {
  className?: string;
}

export const Loader: FC<LoaderProps> = ({ className }) => {
  return (
    // Announced by screen readers while content loads
    <div className={cn("loader", className)} role="status" aria-label="Завантаження">
      {DOTS.map((dot) => (
        <div key={dot} className={cn("dot")} />
      ))}
    </div>
  );
};
