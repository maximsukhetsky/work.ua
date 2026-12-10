import type { ChangeEvent, FC } from "react";
import { useRef } from "react";
import { Button } from "@components/UI/Button/Button";
import { Input } from "@components/UI/Input/Input";
import { crossSVG, searchSVG } from "@constants/icons";
import classNames from "classnames/bind";
import styles from "./SearchInput.module.scss";

const cn = classNames.bind(styles);

interface SearchInputProps {
  searchValue: string;
  handleSearchChange: (value: string) => void;
}

export const SearchInput: FC<SearchInputProps> = ({ searchValue, handleSearchChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleSearchChange(event.target.value);
  };

  // The clear button unmounts after clearing, so focus goes back to the field
  const handleClear = () => {
    handleSearchChange("");
    inputRef.current?.focus();
  };

  return (
    <div className={cn("search-input")}>
      <div className={cn("search-icon")}>{searchSVG}</div>
      <Input
        ref={inputRef}
        type="search"
        name="search"
        value={searchValue}
        onChange={handleChange}
        placeholder="Посада або компанія"
        aria-label="Посада або компанія"
        className={cn("input")}
      />
      {searchValue && (
        <Button onClick={handleClear} className={cn("clear")} aria-label="Очистити пошук">
          {crossSVG}
        </Button>
      )}
    </div>
  );
};
