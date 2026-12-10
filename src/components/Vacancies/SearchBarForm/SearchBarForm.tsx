import type { FC, SubmitEvent } from "react";
import { useState } from "react";
import { Button } from "@components/UI/Button/Button";
import { Checkbox } from "@components/UI/Checkbox/Checkbox";
import { Input } from "@components/UI/Input/Input";
import { Select } from "@components/UI/Select/Select";
import type { SelectOption } from "@models/common";
import type { SearchFormData } from "@models/searchForm";
import classNames from "classnames/bind";
import { SearchInput } from "./SearchInput/SearchInput";
import styles from "./SearchBarForm.module.scss";

const cn = classNames.bind(styles);

interface SearchBarFormProps {
  cities: readonly SelectOption[];
  initialFormData: SearchFormData;
  onSubmit: (formData: SearchFormData) => void;
}

// Knows nothing about the URL or the API: gets the initial values and returns the filled ones
export const SearchBarForm: FC<SearchBarFormProps> = ({ cities, initialFormData, onSubmit }) => {
  const [formData, setFormData] = useState(initialFormData);

  // One updater for every field: the value type is checked against the field
  const updateFormData = <K extends keyof SearchFormData>(field: K, value: SearchFormData[K]) => {
    setFormData((prevFormData) => ({ ...prevFormData, [field]: value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className={cn("search-bar-form")} onSubmit={handleSubmit}>
      <SearchInput
        searchValue={formData.search}
        handleSearchChange={(search) => updateFormData("search", search)}
      />
      <Select
        value={formData.cityId}
        onChange={(cityId) => updateFormData("cityId", cityId)}
        options={cities}
        aria-label="Місто"
      />
      <Input
        type="number"
        inputMode="numeric"
        min={0}
        name="salaryFrom"
        value={formData.salaryFrom}
        onChange={(event) => updateFormData("salaryFrom", event.target.value)}
        placeholder="Зарплата від"
        aria-label="Зарплата від"
      />
      <Checkbox
        name="isRemote"
        checked={formData.isRemote}
        onChange={(event) => updateFormData("isRemote", event.target.checked)}
        className={cn("remote")}
      >
        Віддалено
      </Checkbox>
      <Button type="submit" className={cn("submit")}>
        Знайти
      </Button>
    </form>
  );
};
