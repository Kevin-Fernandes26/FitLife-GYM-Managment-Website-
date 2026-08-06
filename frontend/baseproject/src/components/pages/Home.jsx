import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import "../styles/Home.css";

function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) return;

        const response = await api.get(`/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setUser(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUser();
  }, []);

  return (
    <>
      {user && (
        <section className="dashboard-section">
          <div className="dashboard-banner">

            <div className="dashboard-left">

              <h1>
                Welcome Back,
                <span className="user-name">
                  {" "}
                  {user.firstName}
                </span>{" "}
                👋
              </h1>

              <p>
                Stay focused. Stay disciplined.
                Every workout gets you closer to your goal.
              </p>

              <div className="dashboard-buttons">

                <Link
                  to="/workout"
                  className="btn btn-warning"
                >
                  Start Workout
                </Link>

                <Link
                  to="/subscriptions"
                  className="btn btn-outline-light"
                >
                  My Subscription
                </Link>

              </div>

            </div>

            <div className="dashboard-right">

              <div className="level-card">
                <h5>Fitness Level</h5>

                <h2>
                  {user.fitnessLevel}
                </h2>

                <div className="progress mt-3">

                  <div
                    className="progress-bar bg-warning"
                    style={{ width: "35%" }}
                  >
                    35%
                  </div>

                </div>

              </div>

            </div>

          </div>

          <div className="container mt-5">

            <div className="row g-4">

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    ⚖️
                  </div>

                  <h5>Weight</h5>

                  <h3>
                    {user.weight} kg
                  </h3>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    📏
                  </div>

                  <h5>Height</h5>

                  <h3>
                    {user.height} cm
                  </h3>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    🎂
                  </div>

                  <h5>Age</h5>

                  <h3>
                    {user.age}
                  </h3>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    🎯
                  </div>

                  <h5>Goal</h5>

                  <h3>
                    {user.goal}
                  </h3>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    💪
                  </div>

                  <h5>Fitness</h5>

                  <h3>
                    {user.fitnessLevel}
                  </h3>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    📧
                  </div>

                  <h5>Email</h5>

                  <p className="small">
                    {user.email}
                  </p>

                </div>

              </div>

            </div>

            <div className="row mt-5">

              <div className="col-lg-7">

                <div className="today-card">

                  <h3>
                    🏋 Today's Workout
                  </h3>

                  <hr />

                  <ul className="workout-list">

                    <li>✅ Warm Up - 10 mins</li>

                    <li>✅ Chest Press - 4 Sets</li>

                    <li>✅ Incline Dumbbell Press</li>

                    <li>✅ Tricep Pushdown</li>

                    <li>✅ Stretching</li>

                  </ul>

                  <Link
                    className="btn btn-warning mt-3"
                    to="/workout"
                  >
                    Continue Workout
                  </Link>

                </div>

              </div>
                            <div className="col-lg-5">

                <div className="motivation-card">

                  <h3>
                    🔥 Daily Motivation
                  </h3>

                  <p>
                    "Success starts with self-discipline.
                    Push yourself because nobody else
                    is going to do it for you."
                  </p>

                  <div className="water-box">

                    <h5>💧 Daily Water Goal</h5>

                    <div className="progress mt-3">

                      <div
                        className="progress-bar bg-info"
                        style={{ width: "70%" }}
                      >
                        70%
                      </div>

                    </div>

                    <small>
                      2.1L / 3L Completed
                    </small>

                  </div>

                </div>

              </div>

                        </div>

            {/* Dashboard Statistics */}

            <div className="row mt-5 g-4">

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    🔥
                  </div>

                  <h5>Calories Burned</h5>

                  <h2>420 kcal</h2>

                  <small>Today's Goal: 600 kcal</small>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    ❤️
                  </div>

                  <h5>BMI</h5>

                  <h2>22.3</h2>

                  <small>Healthy Range</small>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    👑
                  </div>

                  <h5>Membership</h5>

                  <h2>Gold</h2>

                  <small>28 Days Remaining</small>

                </div>

              </div>

            </div>

                    </div>

          {/* Recommended Workouts */}

          <div className="mt-5">

            <h2 className="text-center text-white mb-5">
              💪 Recommended Workouts
            </h2>

            <div className="row g-4">

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    💪
                  </div>

                  <h4>Chest Day</h4>

                  <p>45 Minutes</p>

                  <p>Beginner</p>

                  <Link
                    to="/workout"
                    className="btn btn-warning"
                  >
                    Start Workout
                  </Link>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    🦵
                  </div>

                  <h4>Leg Day</h4>

                  <p>60 Minutes</p>

                  <p>Intermediate</p>

                  <Link
                    to="/workout"
                    className="btn btn-warning"
                  >
                    Start Workout
                  </Link>

                </div>

              </div>

              <div className="col-md-4">

                <div className="stats-card">

                  <div className="stats-icon">
                    🏃
                  </div>

                  <h4>Cardio</h4>

                  <p>20 Minutes</p>

                  <p>Beginner</p>

                  <Link
                    to="/workout"
                    className="btn btn-warning"
                  >
                    Start Workout
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </section>
      )}

      

    </>
  );
}

export default Home;