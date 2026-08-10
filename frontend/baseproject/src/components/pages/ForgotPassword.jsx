import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email
      });

      setMessage(
        response.data ||
        "If the email is registered, a password reset link has been sent."
      );
    } catch (error) {
      console.error(error);

      setMessage(
        "If the email is registered, a password reset link has been sent."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell">

        <div className="auth-card login-box">

          <Link
            className="auth-mobile-brand"
            to="/"
          >
            <span>F</span> FIT<span>LIFE</span>
          </Link>

          <p className="auth-eyebrow">
            Password Recovery
          </p>

          <h2>Forgot your password?</h2>

          <p className="auth-subtitle">
            Enter your email address and we'll send you a link to reset
            your password.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Sending..."
                : "Send Reset Link"}
            </button>

          </form>

          {message && (
            <p className="auth-message">
              {message}
            </p>
          )}

          <p className="auth-switch">

            Remember your password?{" "}

            <Link to="/login">
              Back to Login
            </Link>

          </p>

        </div>

      </section>
    </main>
  );
}

export default ForgotPassword;