import { Routes, Route, Navigate } from "react-router-dom";
import { ItemPage, ListPage, StatsPage } from "./pages";
import { NotFoundPage } from "./pages/notFoundPage";

export const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/list" replace />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
};
