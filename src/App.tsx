import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import SelectBusiness from "./pages/SelectBusiness";
import Dashboard from "./pages/Dashboard/Dashboard";
import Sales from "./pages/Sales/Sales";
import Products from "./pages/Products/Products";
import ProtectedRoute from "./routes/ProtectedRoute";
import BusinessGate from "./business/BusinessGate";
import AppShell from "./components/Layout/Appshell";

export default function App() {
  return (
    <Routes>
      {/* ───────── PUBLIC ───────── */}
      <Route path="/login" element={<Login />} />

      {/* ───────── AUTHENTICATED (NO BUSINESS YET) ───────── */}
      <Route
        path="/select-business"
        element={
          <ProtectedRoute>
            <SelectBusiness />
          </ProtectedRoute>
        }
      />

      {/* ───────── AUTHENTICATED + BUSINESS SELECTED ───────── */}
      <Route
        element={
          <ProtectedRoute>
            <BusinessGate>
              <AppShell />
            </BusinessGate>
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/sales" element={<Sales/>} />
        {/* future protected routes go here */}
      </Route>

      {/* ───────── FALLBACK ───────── */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
