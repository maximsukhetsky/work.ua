import type { ComponentProps, FC } from "react";
import classNames from "classnames/bind";
import styles from "./Badge.module.scss";

const cn = classNames.bind(styles);

type BadgeState = { isHot: true; isClosed?: never } | { isClosed: true; isHot?: never };

type BadgeProps = ComponentProps<"div"> &
  BadgeState & {
    size?: "sm" | "md";
  };

export const Badge: FC<BadgeProps> = ({
  className,
  isHot = false,
  isClosed = false,
  size = "sm",
  ...props
}) => {
  return (
    <div
      className={cn(
        "badge",
        `badge--${size}`,
        { "badge--hot": isHot, "badge--closed": isClosed },
        className,
      )}
      {...props}
    />
  );
};
