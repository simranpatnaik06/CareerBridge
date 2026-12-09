
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
  };

  return (
    <main className="forgot-page">

      <section className="forgot-left">

        <Link to="/" className="forgot-brand">
          Career<span>Bridge.</span>
        </Link>

        <div className="forgot-intro">

          <span className="forgot-label">
            A FRESH START
          </span>

          <h1>
            Lost your way?
            <br />
            <span>We've got you.</span>
          </h1>

          <p>
            Sometimes a little reset is all you need.
            Let's help you get back to your career journey.
          </p>

          <div className="forgot-decoration">
            <div className="forgot-circle circle-one"></div>
            <div className="forgot-circle circle-two"></div>

            <div className="forgot-decoration-text">
              <span>YOUR NEXT CHAPTER</span>
              <p>Is still waiting.</p>
            </div>
          </div>

        </div>

        <p className="forgot-footer">
          © 2026 CareerBridge. All rights reserved.
        </p>

      </section>


      <section className="forgot-right">

        <div className="forgot-card">

          {!submitted ? (
            <>

              <div className="forgot-heading">

                <span className="forgot-welcome">
                  PASSWORD RECOVERY
                </span>

                <h2>Forgot your password?</h2>

                <p>
                  No worries. Enter the email address
                  associated with your account and
                  we'll help you get back in.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                <label htmlFor="forgot-email">
                  Email Address
                </label>

                <input
                  type="email"
                  id="forgot-email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button type="submit" className="forgot-submit">
                  Continue <span>→</span>
                </button>

              </form>

              <Link to="/login" className="forgot-back">
                ← Back to Log In
              </Link>
            </>
          ) : (
            <div className="forgot-success">

              <div className="forgot-success-icon">✓</div>

              <span className="forgot-welcome">
                REQUEST RECEIVED
              </span>

              <h2>Check your inbox.</h2>

              <p>
                If an account is associated with
                <strong> {email}</strong>, password
                reset instructions will be sent there.
              </p>

              <button
                className="forgot-submit"
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                }}
              >
                Try another email
              </button>

              <Link to="/login" className="forgot-back">
                ← Back to Log In
              </Link>

            </div>
          )}

        </div>

      </section>

    </main>
  );
}

export default ForgotPassword;
