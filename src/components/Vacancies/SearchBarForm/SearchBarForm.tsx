import type { FC, SubmitEvent } from "react";
import { useState } from "react";
import { Button } from "@components/UI/Button/Button";
import { Checkbox } from "@components/UI/Checkbox/Checkbox";
import { Input } from "@components/UI/Input/Input";
import { Select } from "@components/UI/Select/Select";
import type { SelectOption } from "@models/select";
import classNames from "classnames/bind";
import { SearchInput } from "./SearchInput/SearchInput";
import styles from "./SearchBarForm.module.scss";

const cn = classNames.bind(styles);

// Field names speak the UI language; the URL param names (q, city, remote) appear only in the mapper
interface SearchFormData {
  search: string;
  cityId: string; // "" = all cities
  salaryFrom: string;
  isRemote: boolean;
}

const INITIAL_FORM_DATA: SearchFormData = {
  search: "",
  cityId: "",
  salaryFrom: "",
  isRemote: false,
};

interface SearchBarFormProps {
  cityOptions: readonly SelectOption[];
}

export const SearchBarForm: FC<SearchBarFormProps> = ({ cityOptions }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // One updater for every field: the value type is checked against the field
  const updateFormData = <K extends keyof SearchFormData>(field: K, value: SearchFormData[K]) => {
    setFormData((prevFormData) => ({ ...prevFormData, [field]: value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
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
        options={cityOptions}
        aria-label="Місто"
      />
      <Input
        type="number"
        inputMode="numeric"
        min={0}
        value={formData.salaryFrom}
        onChange={(event) => updateFormData("salaryFrom", event.target.value)}
        placeholder="Зарплата від"
        aria-label="Зарплата від"
      />
      <Checkbox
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
