import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="row">

          <div className="col-lg-4 col-md-6 mb-4">
            <h2 className="footer-logo">FITLIFE</h2>

            <p>
              FitLife is a Gym Management System that helps members
              manage workouts, memberships and fitness goals with an
              easy-to-use dashboard.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h5>Quick Links</h5>

            <ul className="footer-links">
              <li>Home</li>
              <li>Dashboard</li>
              <li>Workout</li>
              <li>Membership</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Our Services</h5>

            <ul className="footer-links">
              <li>✔ Personal Training</li>
              <li>✔ Nutrition Guidance</li>
              <li>✔ Workout Plans</li>
              <li>✔ BMI Calculator</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Contact</h5>

            <p>📍 Mumbai, Maharashtra</p>
            <p>📞 +91 98765 43210</p>
            <p>✉ fitlife2264@gmail.com</p>

            <p>
              🌐 Facebook &nbsp;&nbsp;
              📷 Instagram &nbsp;&nbsp;
              💼 LinkedIn
            </p>
          </div>

        </div>

        <hr />

        <div className="text-center">
          © 2026 FitLife Gym Management System | Developed by Kevin Fernandes
        </div>

      </div>
    </footer>
  );
}

export default Footer;