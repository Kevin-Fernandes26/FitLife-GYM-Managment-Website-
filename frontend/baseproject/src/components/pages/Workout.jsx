import React, { useState } from "react";
import "../styles/Workout.css";
import pushImg from "../../assets/push.jpg";
import pullImg from "../../assets/pull.jpg";
import legsImg from "../../assets/legs.jpg";
import armsImg from "../../assets/arms.jpg";
import coreImg from "../../assets/core.jpg";
import restImg from "../../assets/rest.jpg";

function Workout() {
  const workouts = [
    "Push  Day ",
    "Pull  Day ",
    "Legs  Day ",
    "Arms  Day ",
    "Core  Day ",
    "Rest And Recovery Day"
  ];

  const [completed, setCompleted] = useState([]);

  const markDone = (workout) => {
    if (completed.includes(workout)) {
      setCompleted(completed.filter((w) => w !== workout));
    } else {
      setCompleted([...completed, workout]);
    }
  };

  return (
    <div className="workout-page">

      {/* 🔥 DAY CARDS */}
      <div className="container mb-4">
        <h2 className="text-center mb-4">Weekly Workout Plan</h2>

        <div className="row g-4">

          {/* PUSH */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={pushImg} alt="push" />
              <h5>Push Day</h5>
              <p>Bench Press, Incline, Decline, Fly's</p>
            </div>
          </div>

          {/* PULL */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={pullImg} alt="pull" />
              <h5>Pull Day</h5>
              <p>Deadlift, Rows, Pull-ups, Lat Pulldown</p>
            </div>
          </div>

          {/* LEGS */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={legsImg} alt="legs" />
              <h5>Leg Day</h5>
              <p>Squats, Lunges, Leg Press, Calf Raises</p>
            </div>
          </div>

          {/* ARMS */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={armsImg} alt="arms" />
              <h5>Arms Day</h5>
              <p>Biceps Curl, Triceps Pushdown, Hammer Curl</p>
            </div>
          </div>

          {/* CORE */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={coreImg} alt="core" />
              <h5>Core Day</h5>
              <p>Plank, Crunches, Leg Raises</p>
            </div>
          </div>

          {/* REST */}
          <div className="col-md-4">
            <div className="day-card">
              <img src={restImg} alt="rest" />
              <h5>Rest & Recovery</h5>
              <p>Stretching, Light Cardio, Recovery</p>
            </div>
          </div>

        </div>
      </div>

      {/* 🔥 TRACKER */}
      <div className="workout-title">
        <h2>Workout Tracker</h2>
        <p>Select your daily workout and track your progress</p>
      </div>

      {workouts.map((w, index) => (
        <div key={index} className="workout-card">
          <span>{w}</span>

          <button onClick={() => markDone(w)}>
            {completed.includes(w) ? "Completed" : "Mark Done"}
          </button>
        </div>
      ))}

      <h4 className="mt-4">Completed Workouts:</h4>
      <ul>
        {completed.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>

    </div>
  );
}

export default Workout;