// Types shared across modules that belong to no API entity (vacancy, city)

// An option of the Select component; also the shape the cities endpoint returns
export interface SelectOption {
  value: string;
  label: string;
}
