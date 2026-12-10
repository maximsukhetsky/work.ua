import type { FC } from "react";
import { Tag } from "@components/UI/Tag/Tag";
import classNames from "classnames/bind";
import styles from "./VacancyTags.module.scss";

const cn = classNames.bind(styles);

interface VacancyTagsProps {
  tags: string[];
  className?: string;
}

export const VacancyTags: FC<VacancyTagsProps> = ({ tags, className }) => {
  if (!tags.length) return null;

  return (
    <div className={cn("vacancy-tags", className)}>
      {tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </div>
  );
};
