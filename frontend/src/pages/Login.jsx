
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const email = e.currentTarget.email.value.trim().toLowerCase();
    const password = e.currentTarget.password.value;

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(responseText || "Invalid email or password.");
      }

      const token = responseText.trim();

      if (!token) {
        throw new Error("The server did not return an authentication token.");
      }

      // Decode the JWT
      const payloadPart = token.split(".")[1];

      if (!payloadPart) {
        throw new Error("Invalid authentication response.");
      }

      const base64 = payloadPart
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      const payload = JSON.parse(
        atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="))
      );

      const accountRole = (payload.role || "").toUpperCase();

      // Check selected account type
      if (
        (role === "student" && accountRole !== "STUDENT") ||
        (role === "admin" && accountRole !== "ADMIN")
      ) {
        throw new Error(
          "This account does not have the selected access role."
        );
      }

      // SAVE AUTHENTICATION IMMEDIATELY
      // localStorage survives normal page refreshes.
      localStorage.setItem("careerbridgeToken", token);
      localStorage.setItem("careerbridgeRole", accountRole);
      localStorage.setItem("careerbridgeCurrentUserEmail", email);

      // Remove only the previous account's cached display name.
      localStorage.removeItem("careerbridgeStudentName");

      window.dispatchEvent(new Event("careerbridgeNameChanged"));

      // Load the authenticated student's own profile.
      if (accountRole === "STUDENT") {
        const profileResponse = await fetch(
          "http://localhost:8080/api/student/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!profileResponse.ok) {
          throw new Error(
            "Login succeeded, but your profile could not be loaded. Please try again."
          );
        }

        const profile = await profileResponse.json();

        localStorage.setItem(
          "careerbridgeStudentName",
          profile.name || ""
        );

        window.dispatchEvent(new Event("careerbridgeNameChanged"));
      }

      navigate(
        accountRole === "STUDENT" ? "/dashboard" : "/admin"
      );

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      <section className="login-left">
        <Link to="/" className="login-brand">
          CareerBridge<span>.</span>
        </Link>

        <div className="login-intro">
          <span className="intro-label">YOUR NEXT CHAPTER</span>

          <h1>
            Every big move
            <br />
            starts with a
            <span> first step.</span>
          </h1>

          <p>
            Find opportunities, discover your potential
            and build a career that feels like yours.
          </p>

          <div className="login-decoration">
            <div className="decoration-circle circle-one"></div>
            <div className="decoration-circle circle-two"></div>
            <div className="decoration-text">
              <span>01</span>
              <p>Discover. Apply. Grow.</p>
            </div>
          </div>
        </div>

        <p className="left-footer">
          © 2026 CareerBridge. All rights reserved.
        </p>
      </section>

      <section className="login-right">

        <div className="login-card">

          <div className="login-heading">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Let's get you in.</h2>
            <p>Choose your account type to continue.</p>
          </div>

          <div className="role-selection">

            <button
              type="button"
              className={`role-option ${role === "student" ? "active" : ""}`}
              onClick={() => {
                setRole("student");
                setError("");
              }}
            >
              <span className="role-icon">🎓</span>
              <span className="role-name">Student</span>
              <span className="role-description">
                Find your next opportunity
              </span>
            </button>

            <button
              type="button"
              className={`role-option ${role === "admin" ? "active" : ""}`}
              onClick={() => {
                setRole("admin");
                setError("");
              }}
            >
              <span className="role-icon">✦</span>
              <span className="role-name">Admin</span>
              <span className="role-description">
                Manage opportunities
              </span>
            </button>

          </div>

          <form onSubmit={handleLogin}>

            <div className="form-heading">
              <h3>
                {role === "student"
                  ? "Student login"
                  : "Admin login"}
              </h3>
              <span className="role-indicator">
                {role.toUpperCase()}
              </span>
            </div>

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="password-input">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p style={{ color: "#d9534f", fontSize: "13px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log in"} <span>→</span>
            </button>

          </form>

          {role === "student" && (
            <p className="signup-text">
              New to CareerBridge?
              <Link to="/signup"> Create an account</Link>
            </p>
          )}

          {role === "admin" && (
            <p className="signup-text admin-note">
              Administrator access is restricted to authorised accounts.
            </p>
          )}

        </div>

        <Link to="/" className="back-home">
          ← Back to homepage
        </Link>

      </section>

    </main>
  );
}
