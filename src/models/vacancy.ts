import type { City } from "./city";

export interface Company {
  name: string;
  logo: string | null;
}

// UAH per month; either bound may be missing
export interface Salary {
  from?: number;
  to?: number;
}

export interface Vacancy {
  id: number;
  title: string;
  company: Company;
  city: City | null;
  salary: Salary | null;
  remote: boolean;
  tags: string[];
  description: string; // plain text, paragraphs separated by \n
  publishedAt: string; // ISO 8601
  isHot: boolean;
  isClosed: boolean;
  isFavorite: boolean; // saved by the current token
}

// Query params of GET /vacancies, typed exactly as the API accepts them
export interface VacanciesParams {
  q?: string;
  city?: number; // city id
  salaryFrom?: number;
  remote?: 1;
  page?: number;
}

// Response of GET /vacancies
export interface VacanciesResponse {
  items: Vacancy[];
  total: number;
  page: number;
  pages: number;
}
