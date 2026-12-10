import type { ComponentProps, FC } from "react";
import classNames from "classnames/bind";
import styles from "./Message.module.scss";

const cn = classNames.bind(styles);

type MessageProps = ComponentProps<"p"> & {
  isError?: boolean;
};

export const Message: FC<MessageProps> = ({ className, isError = false, ...props }) => {
  return <p className={cn("message", { "message--error": isError }, className)} {...props} />;
};
