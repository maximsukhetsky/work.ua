import type { FC, ReactNode } from "react";
import classNames from "classnames/bind";
import styles from "./Layout.module.scss";

const cn = classNames.bind(styles);

interface LayoutProps {
  children: ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  return <main className={cn("layout")}>{children}</main>;
};
