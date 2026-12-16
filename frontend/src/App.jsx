
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import ForgotPassword from "./pages/ForgotPassword";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import Applications from "./pages/Applications";
import AdminDashboard from "./pages/AdminDashboard";
import StudentProfile from "./pages/StudentProfile/StudentProfile";
import AdminProfile from "./pages/AdminProfile";

import "./App.css";

// Protect routes based on login and user role
function ProtectedRoute({ allowedRole, children }) {
  const token = localStorage.getItem("careerbridgeToken");
  const role = localStorage.getItem("careerbridgeRole");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== allowedRole) {
    return (
      <Navigate
        to={role === "ADMIN" ? "/admin" : "/login"}
        replace
      />
    );
  }

  return children;
}

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar
              onLogin={() => navigate("/login")}
              onSignup={() => navigate("/signup")}
            />
            <Landing />
          </>
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected Student Pages */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/opportunities"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <Opportunities />
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <Applications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentProfile />
          </ProtectedRoute>
        }
      />

      {/* Protected Admin Pages */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/profile"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/opportunities"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
