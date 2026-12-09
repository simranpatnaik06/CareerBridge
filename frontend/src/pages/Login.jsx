
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const demoAccounts = {
  student: {
    email: "student@test.com",
    password: "student123",
  },
  admin: {
    email: "admin@test.com",
    password: "admin123",
  },
};

 const handleLogin = (e) => {
  e.preventDefault();

  const email = e.currentTarget.email.value.trim();
  const password = e.currentTarget.password.value;

  const account = demoAccounts[role];

  if (
    email === account.email &&
    password === account.password
  ) {
    navigate(role === "student" ? "/dashboard" : "/admin");
  } else {
    alert("Invalid email or password!");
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
              onClick={() => setRole("student")}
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
              onClick={() => setRole("admin")}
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

            <button type="submit" className="login-submit">
              Log in <span>→</span>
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
