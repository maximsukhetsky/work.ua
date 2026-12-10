import { NotFound } from "@components/NotFound/NotFound";
import { ErrorBoundary } from "@components/UI/ErrorBoundary/ErrorBoundary";
import { Layout } from "@components/UI/Layout/Layout";
import { Vacancies } from "@components/Vacancies/Vacancies";
import { VacancyDetails } from "@components/VacancyDetails/VacancyDetails";
import { ROUTES } from "@constants/common";
import { Route, Routes, useLocation } from "react-router";

export const App = () => {
  const { pathname } = useLocation();

  return (
    <Layout>
      {/* A new path resets the boundary: after an error, going to another page works again */}
      <ErrorBoundary key={pathname}>
        <Routes>
          <Route path={ROUTES.vacancies} element={<Vacancies />} />
          <Route path={ROUTES.vacancy} element={<VacancyDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Layout>
  );
};
