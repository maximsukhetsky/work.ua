// Field names speak the UI language; the URL param names (q, city, remote) appear only in the mappers
export interface SearchFormData {
  search: string;
  cityId: string; // "" = all cities
  salaryFrom: string;
  isRemote: boolean;
}
