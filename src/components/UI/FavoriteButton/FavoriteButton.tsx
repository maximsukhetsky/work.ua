import type { ComponentProps, FC } from "react";
import { Button } from "@components/UI/Button/Button";
import { heartSVG } from "@constants/icons";
import classNames from "classnames/bind";
import styles from "./FavoriteButton.module.scss";

const cn = classNames.bind(styles);

type FavoriteButtonProps = Omit<ComponentProps<typeof Button>, "children" | "aria-pressed"> & {
  isFavorite: boolean;
  hasLabel?: boolean;
};

export const FavoriteButton: FC<FavoriteButtonProps> = ({
  className,
  isFavorite,
  hasLabel = false,
  ...props
}) => {
  return (
    <Button
      className={cn(
        "favorite-button",
        hasLabel ? "favorite-button--labeled" : "favorite-button--icon",
        { "favorite-button--active": isFavorite },
        className,
      )}
      aria-label={hasLabel ? undefined : "Зберегти вакансію"}
      aria-pressed={hasLabel ? undefined : isFavorite}
      {...props}
    >
      {heartSVG}
      {hasLabel && (isFavorite ? "Збережено" : "Зберегти")}
    </Button>
  );
};
