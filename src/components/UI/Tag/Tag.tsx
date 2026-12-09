import type { ComponentProps, FC } from "react";
import classNames from "classnames/bind";
import styles from "./Tag.module.scss";

const cn = classNames.bind(styles);

type TagProps = Omit<ComponentProps<"div">, "className">;

export const Tag: FC<TagProps> = (props) => {
  return <div className={cn("tag")} {...props} />;
};
