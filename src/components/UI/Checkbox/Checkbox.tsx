import type { ComponentProps, FC, ReactNode } from "react";
import { checkSVG } from "@constants/icons";
import classNames from "classnames/bind";
import styles from "./Checkbox.module.scss";

const cn = classNames.bind(styles);

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & {
  children: ReactNode;
};

export const Checkbox: FC<CheckboxProps> = ({ className, children, ...props }) => {
  return (
    <label className={cn("checkbox", className)}>
      <input className={cn("input")} type="checkbox" {...props} />
      <span className={cn("indicator")}>{checkSVG}</span>
      <span className={cn("content")}>{children}</span>
    </label>
  );
};
