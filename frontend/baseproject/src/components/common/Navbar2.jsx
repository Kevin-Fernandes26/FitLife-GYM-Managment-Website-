import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar2() {
  const firstName = localStorage.getItem("firstName");
  const navigate = useNavigate();

  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoggedIn(!!token);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid px-4">

        <Link className="navbar-brand text-uppercase fw-bold" to="/">
          FitLife
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTwo"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarTwo">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#features">
                Features
              </a>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/subscriptions">
                Subscriptions
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#team">
                Team
              </a>
            </li>

          </ul>

          <div className="d-flex gap-2">

            {!loggedIn ? (
              <>
                <Link className="btn btn-outline-light" to="/login">
                  Login
                </Link>

                <Link className="btn btn-warning" to="/register">
                  Register
                </Link>
              </>
            ) : (
              <>
                <span className="text-white align-self-center me-2">
                  Welcome {firstName}
                </span>

                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar2;