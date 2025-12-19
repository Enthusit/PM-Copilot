import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SessionPage from "./pages/SessionPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/session/:session_id" element={<SessionPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
