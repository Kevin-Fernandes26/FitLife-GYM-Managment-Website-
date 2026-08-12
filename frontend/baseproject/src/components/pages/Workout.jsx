import React, { useEffect, useState } from "react";
import "../styles/workout.css";
import { useNavigate } from "react-router-dom";

import pushImg from "../../assets/push.jpg";
import pullImg from "../../assets/pull.jpg";
import legsImg from "../../assets/legs.jpg";
import armsImg from "../../assets/arms.jpg";
import coreImg from "../../assets/core.jpg";
import restImg from "../../assets/rest.jpg";

import {
  getAllWorkouts,
  getCompletedThisWeek,
  getUserWorkoutAssignments,
  getWorkoutById,
  
} from "../../api";

function Workout() {
  const navigate = useNavigate();

  const [workouts, setWorkouts] = useState([]);
  const [completed, setCompleted] = useState([]);

  const userId = localStorage.getItem("userId");

  // Images for each workout
  const workoutImages = {
  "Push Day": pushImg,
  "Pull Day": pullImg,
  "Leg Day": legsImg,
  "Arms Day": armsImg,
  "Core Day": coreImg,
  "Recovery Day": restImg,
};

  // Fetch workouts from database
  useEffect(() => {
  loadData();
}, []);

  const loadData = async () => {
  try {
    let assignments = [];

    try {
      const assignmentResponse = await getUserWorkoutAssignments(userId);
      assignments = assignmentResponse.data || [];
    } catch (assignmentError) {
      console.log("No assignment data available; loading default plans.", assignmentError);
    }

    if (assignments.length > 0) {
      const dayOrder = {
        MONDAY: 1,
        TUESDAY: 2,
        WEDNESDAY: 3,
        THURSDAY: 4,
        FRIDAY: 5,
        SATURDAY: 6,
        SUNDAY: 7,
      };
      const assignedWorkouts = await Promise.all(
        [...assignments]
          .sort((a, b) => (dayOrder[a.assignedDay] || 99) - (dayOrder[b.assignedDay] || 99))
          .map((assignment) =>
          getWorkoutById(assignment.workoutId).then((response) => ({
            ...response.data,
            workoutDay: assignment.assignedDay,
          }))
        )
      );
      setWorkouts(assignedWorkouts);
    }

    if (assignments.length === 0) {
      const workoutResponse = await getAllWorkouts();
      setWorkouts(workoutResponse.data || []);
    }

    const historyResponse = await getCompletedThisWeek(userId);

setCompleted(historyResponse.data);

  } catch (error) {
    console.log(error);
  }
};

  // Save completed workout
  

  return (
    <div className="workout-page">
  <div className="container py-5">

      <h2 className="text-center text-white mb-5">
        Weekly Workout Plan
      </h2>

      <div className="row g-4">
                {workouts.map((workout) => (

          <div className="col-md-4" key={workout.id}>

            <div
    className="day-card h-100"
    onClick={() => navigate(`/workout/${workout.id}`)}
    style={{ cursor: "pointer" }}
>

              <img
                src={workoutImages[workout.workoutName]}
                alt={workout.workoutName}
                className="img-fluid"
              />

              <div className="p-3">

                <h4>{workout.workoutName}</h4>

                <p>{workout.description}</p>

                <p>
                  <strong>Muscle:</strong> {workout.muscleGroup}
                </p>

                <p>
                  <strong>Difficulty:</strong> {workout.difficulty}
                </p>

                <p>
                  <strong>Duration:</strong> {workout.duration} Minutes
                </p>

                <button
  className={
    completed.includes(workout.id)
      ? "btn btn-success w-100"
      : "btn btn-warning w-100"
  }
  onClick={(e) => {
    e.stopPropagation();
    navigate(`/workout/${workout.id}`);
  }}
  disabled={completed.includes(workout.id)}
>
  {completed.includes(workout.id)
    ? "Completed ✓"
    : "Start Workout"}
            </button>

              </div>

            </div>

          </div>
          

        ))}

        </div>
      </div>

    </div>
  );
}

export default Workout;
