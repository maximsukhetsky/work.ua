import type { ComponentProps, FC } from "react";
import { Button } from "@components/UI/Button/Button";
import classNames from "classnames/bind";
import styles from "./Control.module.scss";

const cn = classNames.bind(styles);

type ControlProps = ComponentProps<typeof Button>;

export const Control: FC<ControlProps> = ({ className, ...props }) => {
  return <Button className={cn("control", className)} {...props} />;
};
