import React from "react";
import "../styles/Subscriptions.css";

function Subscriptions() {
  return (
    <section className="subscriptions-section">
      <div className="container text-center">

        <h2 className="mb-4">Choose Your Membership Plan</h2>
        <p className="mb-5">
          Select a plan that fits your fitness journey and start transforming today.
        </p>

        <div className="row g-4">

          {/* BASIC PLAN */}
          <div className="col-md-4">
            <div className="plan-card">
              <h4>Basic</h4>
              <h2>₹999<span>/month</span></h2>
              <ul>
                <li>Gym Access</li>
                <li>Basic Equipment</li>
                <li>Locker Facility</li>
              </ul>
              <button className="btn btn-dark w-100">Join Now</button>
            </div>
          </div>

          {/* STANDARD PLAN */}
          <div className="col-md-4">
            <div className="plan-card highlight">
              <h4>Standard</h4>
              <h2>₹1499<span>/month</span></h2>
              <ul>
                <li>All Basic Features</li>
                <li>Personal Trainer</li>
                <li>1 on 1 Sessions</li>
              </ul>
              <button className="btn btn-dark w-100">Join Now</button>
            </div>
          </div>

          {/* PREMIUM PLAN */}
          <div className="col-md-4">
            <div className="plan-card">
              <h4>Premium</h4>
              <h2>₹1999<span>/month</span></h2>
              <ul>
                <li>All Standard Features</li>
                <li>Advanced Equipment</li>
                <li>Diet Plan</li>
              </ul>
              <button className="btn btn-dark w-100">Join Now</button>
            </div>
          </div>


          <div></div>

        </div>
      </div>
    </section>
  );
}

export default Subscriptions;