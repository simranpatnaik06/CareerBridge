
import { Routes, Route, useNavigate } from "react-router-dom";

import ForgotPassword from "./pages/ForgotPassword";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import Applications from "./pages/Applications";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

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

      <Route
        path="/login"
        element={<Login />}
      />
      
      <Route 
      path="/admin" 
      element={<AdminDashboard />} 
      />

        <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

        <Route 
        path="/opportunities"
        element={<Opportunities />}
      />

        <Route 
        path="/dashboard" 
        element={<Dashboard />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route 
      path="/applications" 
      element={<Applications />} 
      />

    </Routes>
  );
}

export default App;
