import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import { BusinessProvider } from "./business/BusinessContext";

// Pages
import Login from "./pages/Login";
import SelectBusiness from "./pages/SelectBusiness";
import CreateBusiness from "./pages/CreateBusiness";
import Dashboard from "./pages/Dashboard/Dashboard";
import InventoryPage from "./pages/inventory";
import ProductsPage from "./pages/products"; // Assuming this will exist
import POSScreen from "./pages/sales/POSScreen";

// Components
import ProtectedRoute from "./routes/ProtectedRoute";
import BusinessGate from "./business/BusinessGate";


export default function App() {
  return (
    <AuthProvider>
      <BusinessProvider>
        <Routes>
          {/* ───────── PUBLIC ROUTES ───────── */}
          <Route path="/login" element={<Login />} />

          {/* ───────── AUTHENTICATED ROUTES ───────── */}
          {/* This route wraps all pages that require a user to be logged in AND a business to be selected */}
          <Route
            element={
              <ProtectedRoute>
                <BusinessGate />
              </ProtectedRoute>
            }
          >
            {/* These are the "inner" pages that BusinessGate controls access to */}
            {/* The BusinessGate component will render the AppShell and the Outlet for these pages */}
            <Route path="/dashboard" element={<Dashboard />} />
            {/*<Route path="/products" element={<ProductsPage />} />*/}
            
            {/* Add other protected routes here */}
            <Route path="/inventory" element={<InventoryPage/>} />
            <Route path="/products" element={<ProductsPage/>} />
            <Route path="/sales" element={<POSScreen />} />

            {/* Default route for authenticated users */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* Routes for when a user is logged in but hasn't selected a business yet */}
          <Route
            path="/select-business"
            element={
              <ProtectedRoute>
                <SelectBusiness />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-business"
            element={
              <ProtectedRoute>
                <CreateBusiness />
              </ProtectedRoute>
            }
          />

          {/* ───────── FALLBACK ───────── */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BusinessProvider>
    </AuthProvider>
  );
}