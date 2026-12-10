import { Loader } from "@components/UI/Loader/Loader";
import classNames from "classnames/bind";
import styles from "./PageLoader.module.scss";

const cn = classNames.bind(styles);

export const PageLoader = () => {
  return (
    <div className={cn("page-loader")}>
      <Loader />
    </div>
  );
};
