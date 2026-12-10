import type { ComponentProps, FC } from "react";
import { Button } from "@components/UI/Button/Button";
import classNames from "classnames/bind";
import styles from "./Message.module.scss";

const cn = classNames.bind(styles);

type MessageProps = ComponentProps<"p"> & {
  isError?: boolean;
  onRetry?: () => void;
};

export const Message: FC<MessageProps> = ({
  className,
  isError = false,
  onRetry,
  children,
  ...props
}) => {
  return (
    <p className={cn("message", { "message--error": isError }, className)} {...props}>
      {children}
      {onRetry && (
        <Button className={cn("retry")} onClick={onRetry}>
          Спробувати ще
        </Button>
      )}
    </p>
  );
};
