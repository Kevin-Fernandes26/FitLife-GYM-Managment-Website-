import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useMembership } from "./MembershipContext";
import "../styles/Navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const [loggedIn, setLoggedIn] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [role, setRole] = useState("USER");
  const { membership } = useMembership();


  const sendLogoutEmail = async (userId) => {
    try {
        await fetch(`http://localhost:8080/api/auth/logout/${userId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        });
    } catch (error) {
        console.log("Logout email failed:", error);
    }
};

  useEffect(() => {

    const token = localStorage.getItem("token");

    setLoggedIn(!!token);

    setFirstName(localStorage.getItem("firstName"));
    setRole(localStorage.getItem("role") || "USER");

  }, [location]);

  const logout = async () => {

    const userId = localStorage.getItem("userId");

    try {

        if (userId) {
            await fetch(
                `http://localhost:8080/api/auth/logout/${userId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
        }

    } catch (error) {

        console.log("Logout email failed:", error);

    } finally {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("firstName");
        localStorage.removeItem("role");

        navigate("/");
    }
};

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">

      <div className="container">

        <Link
  className="navbar-brand text-uppercase fw-bold"
  to={
    !loggedIn
      ? "/"
      : role === "ADMIN"
      ? "/admin"
      : role === "TRAINER"
      ? "/trainer"
      : "/dashboard"
  }
>
  <span className="navbar-logo">F</span>
<span>FitLife</span>
</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTwo"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarTwo"
        >

          <ul className="navbar-nav mx-auto">

            {!loggedIn ? (

              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>

                <li className="nav-item">
  <Link className="nav-link" to="/features">
    Features
  </Link>
</li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/subscriptions"
                  >
                    Subscriptions
                  </Link>
                </li>

              </>

            ) : role === "ADMIN" ? (

              <>
                <li className="nav-item"><Link className="nav-link" to="/admin">Admin Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/memberships">Memberships</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/payments">Payments</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/reports">Reports</Link></li>
              </>

            ) : role === "TRAINER" ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/trainer">Trainer Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/trainer/members">My Members</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/trainer/plans">Workout Plans</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/trainer/profile">My Profile</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/trainer/requests">Requests</Link></li>
              </>
            ) : (

              <>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/dashboard"
                  >
                    Dashboard
                  </Link>
                </li>

                {membership?.gymAccess && <li className="nav-item"><Link className="nav-link" to="/workout">Workout</Link></li>}

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/subscriptions"
                  >
                    Membership
                  </Link>
                </li>
                {membership?.trainerSupport && <li className="nav-item"><Link className="nav-link" to="/find-trainer">Find Trainer</Link></li>}

              </>

            )}

          </ul>

          <div className="d-flex gap-2">

            {!loggedIn ? (

              <>
                <Link
                  className="btn btn-outline-light"
                  to="/login"
                >
                  Login
                </Link>

                <Link
                  className="btn btn-warning"
                  to="/register"
                >
                  Register
                </Link>

              </>

            ) : (

              <>

                <span className="text-white align-self-center me-3">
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

export default Navbar;
