import type { ComponentProps, FC } from "react";
import classNames from "classnames/bind";
import styles from "./Button.module.scss";

const cn = classNames.bind(styles);

type ButtonProps = ComponentProps<"button">;

export const Button: FC<ButtonProps> = ({ className, type = "button", ...props }) => {
  return <button className={cn("button", className)} type={type} {...props} />;
};
