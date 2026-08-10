import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import api from "../../api";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!token) {
      setMessage("Invalid or missing password reset token.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/reset-password", {
        token: token,
        newPassword: password
      });

      setSuccess(true);
      setMessage(
        response.data || "Password reset successfully!"
      );

      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
        error.response?.data ||
        "Password reset failed. The link may be invalid or expired."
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
            PASSWORD RECOVERY
          </p>

          <h2>
            Reset your password
          </h2>

          <p className="auth-subtitle">
            Enter your new password below.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>New Password</label>

              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

            </div>

            <div className="form-group">

              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading || !token}
            >
              {loading
                ? "Resetting..."
                : "Reset Password"}
            </button>

          </form>

          {message && (
            <p
              className="auth-message"
              style={{
                color: success ? "#22c55e" : "#ff6b6b"
              }}
            >
              {message}
            </p>
          )}

          {success ? (
            <p className="auth-switch">
              <Link to="/login">
                Go to Login
              </Link>
            </p>
          ) : (
            <p className="auth-switch">
              Remember your password?{" "}

              <Link to="/login">
                Back to Login
              </Link>
            </p>
          )}

        </div>

      </section>
    </main>
  );
}

export default ResetPassword;