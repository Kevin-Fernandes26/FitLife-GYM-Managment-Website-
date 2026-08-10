import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/auth/login", formData);

      const data = response.data;

      // Save login information
      localStorage.setItem("token", data.token);
localStorage.setItem("userId", data.userId);
localStorage.setItem("firstName", data.firstName);
localStorage.setItem("role", data.role);

      setMessage("Login Successful!");

      navigate(data.role === "ADMIN" ? "/admin" : data.role === "TRAINER" ? "/trainer" : "/dashboard");
    } catch (error) {
      console.error(error);

      if (error.response) {
        setMessage(error.response.data.message || "Invalid Email or Password");
      } else {
        setMessage("Could not connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-layout login-container">
        <aside className="auth-intro">
          <Link className="auth-brand" to="/"><span>F</span> FIT<span>LIFE</span></Link>
          <div>
            <p className="auth-eyebrow">Your fitness journey</p>
            <h1>Show up for<br /><em>yourself.</em></h1>
            <p className="auth-intro-copy">Pick up where you left off, track your progress, and keep building the habits that move you forward.</p>
          </div>
          <div className="auth-quote"><span>“</span><p>Discipline is choosing between what you want now and what you want most.</p></div>
        </aside>

        <div className="auth-card login-box">
          <Link className="auth-mobile-brand" to="/"><span>F</span> FIT<span>LIFE</span></Link>
          <p className="auth-eyebrow">Welcome back</p>
          <h2>Sign in to FitLife</h2>
          <p className="auth-subtitle">Enter your details to continue your journey.</p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="forgot-password">
  <Link to="/forgot-password">
    Forgot Password?
  </Link>
</div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {message && (
          <p className="auth-message">
            {message}
          </p>
        )}
        <p className="auth-switch">New to FitLife? <Link to="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}

export default Login;
