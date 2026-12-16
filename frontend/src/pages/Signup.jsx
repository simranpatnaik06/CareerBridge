
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password,
          }),
        }
      );

      const message = await response.text();

      if (!response.ok) {
        throw new Error(message || "Registration failed.");
      }

      alert("Account created successfully! Please log in.");

      navigate("/login");

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* LEFT SIDE */}

      <section className="signup-left">

        <Link to="/" className="signup-brand">
          Career<span>Bridge.</span>
        </Link>

        <div className="signup-intro">
          <span className="signup-label">YOUR NEXT CHAPTER</span>

          <h1>
            Start building
            <br />
            your <span>future.</span>
          </h1>

          <p>
            Create your account and discover opportunities
            that bring you closer to your career goals.
          </p>

          <div className="signup-decoration">
            <div className="signup-circle circle-one"></div>
            <div className="signup-circle circle-two"></div>

            <div className="signup-decoration-text">
              <span>YOUR CAREER ARC</span>
              <p>Starts right here.</p>
            </div>
          </div>
        </div>

        <p className="signup-footer">
          © 2026 CareerBridge. All rights reserved.
        </p>

      </section>

      {/* RIGHT SIDE */}

      <section className="signup-right">

        <div className="signup-card">

          <div className="signup-heading">
            <span className="signup-welcome">GET STARTED</span>

            <h2>Create your account.</h2>

            <p>
              Join CareerBridge and take your first step forward.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <label htmlFor="name">Full Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="password">Password</label>

            <div className="signup-password">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="8"
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label htmlFor="confirmPassword">Confirm Password</label>

            <div className="signup-password">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength="8"
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p style={{ color: "#d9534f", fontSize: "13px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <p className="signup-login-text">
            Already have an account?
            <Link to="/login"> Log In</Link>
          </p>

          <Link to="/" className="signup-back-home">
            ← Back to Home
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Signup;
