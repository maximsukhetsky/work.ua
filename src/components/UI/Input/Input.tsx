import type { ComponentProps, FC } from "react";
import classNames from "classnames/bind";
import styles from "./Input.module.scss";

const cn = classNames.bind(styles);

type InputProps = ComponentProps<"input">;

export const Input: FC<InputProps> = ({ className, type = "text", ...props }) => {
  return <input className={cn("input", className)} type={type} {...props} />;
};
