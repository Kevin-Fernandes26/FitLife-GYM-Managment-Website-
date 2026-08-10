import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getWorkoutExercises,
    getWorkoutById,
    saveWorkoutHistory,
} from "../../api";

import "../styles/WorkoutDetails.css";

function WorkoutDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const [workout, setWorkout] = useState(null);
    const [exercises, setExercises] = useState([]);
    const [completedExercises, setCompletedExercises] = useState([]);
    const [saving, setSaving] = useState(false);

    // User + Workout specific localStorage key
    const storageKey = `completedExercises_${userId}_${id}`;

    // Load workout
    useEffect(() => {

        const loadWorkout = async () => {

            try {

                const workoutResponse =
                    await getWorkoutById(id);

                setWorkout(workoutResponse.data);

                const exerciseResponse =
                    await getWorkoutExercises(id);

                setExercises(exerciseResponse.data);

            } catch (error) {

                console.log(error);

            }

        };

        loadWorkout();

    }, [id]);

    // Load saved exercise progress
    useEffect(() => {

        const saved =
            localStorage.getItem(storageKey);

        if (saved) {

            try {

                setCompletedExercises(
                    JSON.parse(saved)
                );

            } catch (error) {

                console.log(
                    "Invalid saved exercise data",
                    error
                );

                localStorage.removeItem(storageKey);

                setCompletedExercises([]);

            }

        } else {

            setCompletedExercises([]);

        }

    }, [storageKey]);

    // Mark / unmark exercise
    const toggleExercise = (exerciseId) => {

        setCompletedExercises((prev) => {

            let updated;

            if (prev.includes(exerciseId)) {

                updated = prev.filter(
                    (currentId) =>
                        currentId !== exerciseId
                );

            } else {

                updated = [
                    ...prev,
                    exerciseId
                ];

            }

            localStorage.setItem(
                storageKey,
                JSON.stringify(updated)
            );

            return updated;

        });

    };

    // Check that the ACTUAL exercise IDs are completed
    const allExercisesCompleted =
        exercises.length > 0 &&
        exercises.every((exercise) =>
            completedExercises.includes(exercise.id)
        );

    // Complete entire workout
    const completeWorkout = async () => {

        if (!allExercisesCompleted) {

            alert(
                "Please complete all exercises first."
            );

            return;

        }

        if (saving) return;

        if (!userId) {

            alert("User session not found.");

            return;

        }

        try {

            setSaving(true);

            await saveWorkoutHistory({

                userId: Number(userId),

                workoutId: Number(id),

                caloriesBurned:
                    workout.duration * 8,

                duration:
                    workout.duration,

            });

            // Remove temporary exercise progress
            localStorage.removeItem(storageKey);

            alert("Workout Completed!");

            navigate("/workout");

        } catch (error) {

            console.log(error);

            alert(
                "Unable to save workout."
            );

        } finally {

            setSaving(false);

        }

    };

    if (!workout) {

        return (
            <h2 className="text-center text-white mt-5">
                Loading...
            </h2>
        );

    }

    return (

        <div className="container mt-5 text-white">

            <div className="workout-details-card">

                <h1>{workout.workoutName}</h1>

                <p>
                    {workout.description}
                </p>

                <hr />

                <h3>Exercises</h3>

                {exercises.map((exercise) => {

                    const isCompleted =
                        completedExercises.includes(
                            exercise.id
                        );

                    return (

                        <div
                            key={exercise.id}
                            className="exercise-card"
                        >

                            <div className="exercise-info">

                                <h5>
                                    {exercise.exerciseName}
                                </h5>

                                <p>
                                    {exercise.sets} Sets ×{" "}
                                    {exercise.reps} Reps
                                </p>

                            </div>

                            <button
                                type="button"
                                className={
                                    isCompleted
                                        ? "btn btn-success"
                                        : "btn btn-warning"
                                }
                                onClick={() =>
                                    toggleExercise(
                                        exercise.id
                                    )
                                }
                            >

                                {isCompleted
                                    ? "Completed"
                                    : "Mark Done"}

                            </button>

                        </div>

                    );

                })}

                <hr />

                <button
                    type="button"
                    className="btn btn-success w-100 mt-3"
                    onClick={completeWorkout}
                    disabled={
                        !allExercisesCompleted ||
                        saving
                    }
                >

                    {saving
                        ? "Saving..."
                        : allExercisesCompleted
                            ? "Complete Workout"
                            : "Complete All Exercises First"}

                </button>

            </div>

        </div>

    );

}

export default WorkoutDetails;