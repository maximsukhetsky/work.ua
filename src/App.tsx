import { NotFound } from "@components/NotFound/NotFound";
import { Layout } from "@components/UI/Layout/Layout";
import { Vacancies } from "@components/Vacancies/Vacancies";
import { VacancyDetails } from "@components/VacancyDetails/VacancyDetails";
import { ROUTES } from "@constants/common";
import { Route, Routes } from "react-router";

export const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path={ROUTES.vacancies} element={<Vacancies />} />
        <Route path={ROUTES.vacancy} element={<VacancyDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};
