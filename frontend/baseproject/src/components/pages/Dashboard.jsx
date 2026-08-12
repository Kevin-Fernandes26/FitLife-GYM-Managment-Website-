import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import {
  getActiveSubscription,
  getTotalCalories,
  getCompletedWorkoutCount,
  getWater,
  addWater,
  getTodayWorkout,
  getUserWorkoutAssignments,
  getWorkoutById,
  getMyTrainerRequest,
  getAllTrainers,
  getTrainerLeaves,
  removeMyTrainer,
} from "../../api";
import { useMembership } from "../common/MembershipContext";
import "../styles/Dashboard.css";

function Dashboard() {
  const { membership, loading: membershipLoading } = useMembership();

  // ======================
  // USER / DASHBOARD STATE
  // ======================

  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [trainerRequest, setTrainerRequest] = useState(null);
  const [currentTrainer, setCurrentTrainer] = useState(null);
  const [trainerHoliday, setTrainerHoliday] = useState(null);
  const [trainerAvailabilityLoading, setTrainerAvailabilityLoading] = useState(true);
  const [trainerAvailabilityError, setTrainerAvailabilityError] = useState(false);
  const [removeTrainerOpen, setRemoveTrainerOpen] = useState(false);

  const [totalCalories, setTotalCalories] = useState(0);
  const [completedWorkouts, setCompletedWorkouts] = useState(0);

  const TOTAL_WORKOUTS = 6;

  const [water, setWater] = useState(0);
  const [waterUpdating, setWaterUpdating] = useState(false);

  const [todayWorkout, setTodayWorkout] = useState(null);
  const [todayWorkoutLoading, setTodayWorkoutLoading] = useState(true);
  const [isRestDay, setIsRestDay] = useState(false);

  // ======================
  // EDIT PROFILE STATE
  // ======================

  const [editingProfile, setEditingProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
    fitnessLevel: "",
    goal: "",
  });

  // ======================
  // WEEKLY PROGRESS
  // ======================

  const weeklyProgress = Math.round(
    (completedWorkouts / TOTAL_WORKOUTS) * 100
  );

  // ======================
  // TODAY'S WORKOUT
  // ======================

  const loadTodayWorkout = async () => {

    try {

      const userId = localStorage.getItem("userId");
      const today = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"][new Date().getDay()];
      const assignments = (await getUserWorkoutAssignments(userId)).data || [];
      const todayAssignment = assignments.find((assignment) => assignment.assignedDay === today);

      if (todayAssignment) {
        const response = await getWorkoutById(todayAssignment.workoutId);
        setTodayWorkout({ ...response.data, workoutDay: todayAssignment.assignedDay });
        setIsRestDay(false);
      } else {
        setTodayWorkout(null);
        setIsRestDay(true);
      }

    } catch (error) {

      console.log(error);

      setTodayWorkout(null);

    } finally {

      setTodayWorkoutLoading(false);

    }
  };

  // ======================
  // LOAD DASHBOARD
  // ======================

  useEffect(() => {

    const fetchUser = async () => {

      try {

        const userId = localStorage.getItem("userId");

        if (!userId) return;

        // ======================
        // USER DETAILS
        // ======================

        const response = await api.get(`/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setUser(response.data);
        // ======================
        // CALORIES BURNED
        // ======================

        const caloriesResponse =
          await getTotalCalories(userId);

        setTotalCalories(caloriesResponse.data);

        // ======================
        // WATER
        // ======================

        const waterResponse =
          await getWater(userId);

        setWater(waterResponse.data);

        // ======================
        // COMPLETED WORKOUTS
        // ======================

        const completedResponse =
          await getCompletedWorkoutCount(userId);

        setCompletedWorkouts(completedResponse.data);

        // ======================
        // ACTIVE SUBSCRIPTION
        // ======================

        try {

          const subscriptionResponse =
            await getActiveSubscription(userId);

          setSubscription(subscriptionResponse.data);

        } catch (subscriptionError) {
  console.log("SUBSCRIPTION ERROR:", subscriptionError);
  console.log("STATUS:", subscriptionError.response?.status);
  console.log("DATA:", subscriptionError.response?.data);
  setSubscription(null);
}

      } catch (err) {

        console.log(err);

      }

    };

    fetchUser();
    loadTodayWorkout();

  }, [membership?.trainerSupport]);

  useEffect(() => {
    const loadTrainerAvailability = async () => {
      setTrainerAvailabilityLoading(true);
      setTrainerAvailabilityError(false);
      setTrainerRequest(null);
      setCurrentTrainer(null);
      setTrainerHoliday(null);

      try {
        const requestResponse = await getMyTrainerRequest();
        const request = requestResponse.data;

        if (!request) return;

        const [trainerResponse, leaveResponse] = await Promise.all([
          getAllTrainers(),
          getTrainerLeaves(),
        ]);
        const trainer = (trainerResponse.data || []).find((item) => item.id === request.trainerId) || null;

        setTrainerRequest(request);
        setCurrentTrainer(trainer);

        if (trainer) {
          const now = new Date();
          const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
          const approvedHoliday = (leaveResponse.data || []).find((leave) =>
            leave.trainerId === trainer.id &&
            leave.status === "APPROVED" &&
            leave.leaveDate === today
          );
          setTrainerHoliday(approvedHoliday || null);
        }
      } catch (error) {
        console.error("Unable to load trainer availability.", error);
        setTrainerAvailabilityError(true);
      } finally {
        setTrainerAvailabilityLoading(false);
      }
    };

    loadTrainerAvailability();
  }, []);

  const unlinkTrainer = async () => {
    try {
      await removeMyTrainer(trainerRequest.id);
      setTrainerRequest(null);
      setCurrentTrainer(null);
      setRemoveTrainerOpen(false);
      alert("Trainer removed successfully.");
    } catch {
      alert("Unable to remove trainer. Please try again.");
    }
  };

  // ======================
  // EDIT PROFILE
  // ======================

  const openEditProfile = () => {

    setEditForm({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      phone: user.phone || "",
      age: user.age || "",
      height: user.height || "",
      weight: user.weight || "",
      gender: user.gender || "",
      fitnessLevel: user.fitnessLevel || "",
      goal: user.goal || "",
    });

    setProfileMessage("");
    setEditingProfile(true);
  };

  // ======================
  // PROFILE INPUT CHANGE
  // ======================

  const handleProfileChange = (e) => {

    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ======================
  // SAVE PROFILE
  // ======================

  const saveProfile = async (e) => {

    e.preventDefault();

    try {

      setSavingProfile(true);
      setProfileMessage("");

      const userId = localStorage.getItem("userId");

      const response = await api.put(
        `/users/${userId}`,
        {
          firstName: editForm.firstName,
          lastName: editForm.lastName,
          phone: editForm.phone,
          age: editForm.age === "" ? null : Number(editForm.age),
          height: editForm.height === "" ? null : Number(editForm.height),
          weight: editForm.weight === "" ? null : Number(editForm.weight),
          gender: editForm.gender || null,
          fitnessLevel: editForm.fitnessLevel || null,
          goal: editForm.goal || null,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setUser(response.data);

      setProfileMessage("Profile updated successfully!");

      setTimeout(() => {

        setEditingProfile(false);
        setProfileMessage("");

      }, 1000);

    } catch (error) {

      console.log(error);

      setProfileMessage(
        error.response?.data?.message ||
        "Could not update profile."
      );

    } finally {

      setSavingProfile(false);

    }
  };

  // ======================
  // LOADING
  // ======================

  if (!user) {

    return (
      <div className="container text-center mt-5">

        <h2>
          Loading Dashboard...
        </h2>

      </div>
    );

  }

  // ======================
  // BMI
  // ======================

  const bmi = (
    user.weight /
    ((user.height / 100) * (user.height / 100))
  ).toFixed(1);

  const bmiStatus =
    bmi < 18.5
      ? "Underweight"
      : bmi < 25
      ? "Healthy"
      : bmi < 30
      ? "Overweight"
      : "Obese";

  // ======================
  // ADD WATER
  // ======================

  const addWaterIntake = async (amount) => {

    if (waterUpdating) return;

    const previousWater = water;
    const nextWater = Math.max(0, previousWater + amount);

    try {

      setWater(nextWater);
      setWaterUpdating(true);

      const userId =
        localStorage.getItem("userId");

      await addWater({
        userId: Number(userId),
        intakeMl: amount,
      });

    } catch (err) {

      console.log(err);

      setWater(previousWater);

    } finally {

      setWaterUpdating(false);

    }

  };

  // ======================
  // DASHBOARD
  // ======================

  return (

    <section className="dashboard-section">

      {/* ================= BANNER ================= */}

      <div className="dashboard-banner">

        <div className="dashboard-left">

          <h1>

            Welcome Back,

            <span className="user-name">

              {" "}
              {user.firstName}

            </span>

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
              Membership
            </Link>

            <button
              className="btn btn-outline-light"
              onClick={openEditProfile}
            >
              Edit Profile
            </button>

          </div>

          {membership?.trainerSupport && (
            <div className="mt-3 text-white">
              {currentTrainer ? <><strong>Current Trainer: </strong>{currentTrainer.user?.firstName} {currentTrainer.user?.lastName} <button className="btn btn-outline-danger btn-sm ms-2" onClick={() => setRemoveTrainerOpen(true)}>Remove Trainer</button></> : <Link to="/find-trainer">Find a trainer</Link>}
            </div>
          )}

          {!membershipLoading && !membership && (
            <div className="mt-3 text-warning">
              Choose a membership to unlock workouts, trainer support, and other FitLife features. <Link to="/subscriptions">View plans</Link>
            </div>
          )}

        </div>

        <div className="dashboard-right">

          <div className="level-card">

            <h5>
              Fitness Level
            </h5>

            <h2>
              {user.fitnessLevel}
            </h2>

            <div className="progress mt-3">

              <div
                className="progress-bar bg-warning"
                style={{
                  width: `${weeklyProgress}%`,
                }}
              >

                {weeklyProgress}%

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= USER STATS ================= */}

      <div className="container mt-5">

        <div className="row g-4">

          {/* WEIGHT */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Weight
              </h5>

              <h3>
                {user.weight} kg
              </h3>

            </div>

          </div>

          {/* HEIGHT */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Height
              </h5>

              <h3>
                {user.height} cm
              </h3>

            </div>

          </div>

          {/* AGE */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Age
              </h5>

              <h3>
                {user.age}
              </h3>

            </div>

          </div>

          {/* GOAL */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Goal
              </h5>

              <h3>
                {user.goal}
              </h3>

            </div>

          </div>

          {/* BMI */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                BMI
              </h5>

              <h3>
                {bmi}
              </h3>

              <small>
                {bmiStatus}
              </small>

            </div>

          </div>

          {/* EMAIL */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Email
              </h5>

              <p>
                {user.email}
              </p>

            </div>

          </div>

        </div>

        {/* ================= TODAY'S WORKOUT ================= */}

        <div className="row mt-5">

          {/* TODAY WORKOUT */}

          <div className="col-lg-7">

            <div className="today-card">

              <h3>
                Today's Workout
              </h3>

              <hr />

              {/* LOADING */}

              {todayWorkoutLoading ? (

                <p>
                  Loading today's workout...
                </p>

              ) : isRestDay ? (

                /* REST DAY */

                <>

                  <h4>
                    Rest Day
                  </h4>

                  <p>
                    Take a break and allow your body to recover.
                  </p>

                  <ul className="workout-list">

                    <li>
                      Recovery and Rest
                    </li>

                    <li>
                      Light Walking or Stretching
                    </li>

                    <li>
                      Stay Hydrated
                    </li>

                  </ul>

                </>

              ) : todayWorkout ? (

                /* TODAY WORKOUT */

                <>

                  <h4>
                    {todayWorkout.workoutName}
                  </h4>

                  <p>
                    {todayWorkout.description}
                  </p>

                  <ul className="workout-list">

                    <li>
                      Muscle Group:{" "}
                      {todayWorkout.muscleGroup}
                    </li>

                    <li>
                      Duration:{" "}
                      {todayWorkout.duration} Minutes
                    </li>

                    <li>
                      Difficulty:{" "}
                      {todayWorkout.difficulty}
                    </li>

                  </ul>

                  <Link
                    to="/workout"
                    className="btn btn-warning mt-3"
                  >
                    Continue Workout
                  </Link>

                </>

              ) : (

                /* NO WORKOUT */

                <p>
                  No workout scheduled for today.
                </p>

              )}

            </div>

          </div>

          {/* ================= TRAINER AVAILABILITY ================= */}

          <div className="col-lg-5">

            <div className="trainer-availability-card">

              {trainerAvailabilityLoading || membershipLoading ? (

                <>
                  <span className="trainer-availability-eyebrow">Trainer support</span>
                  <h3>Checking trainer availability...</h3>
                  <p>Loading your current trainer and membership access.</p>
                </>

              ) : trainerAvailabilityError ? (

                <>
                  <span className="trainer-availability-eyebrow">Trainer support</span>
                  <h3>Trainer Availability</h3>
                  <p>We couldn't load your trainer availability right now. Please refresh and try again.</p>
                </>

              ) : currentTrainer && trainerHoliday ? (

                <>
                  <span className="trainer-availability-eyebrow">Trainer on holiday</span>
                  <h3>{currentTrainer.user?.firstName} {currentTrainer.user?.lastName}</h3>
                  <p className="trainer-availability-status holiday"><span>●</span> On Holiday</p>
                  <p className="trainer-holiday-date">{trainerHoliday.leaveDate} &rarr; {trainerHoliday.leaveDate}</p>
                  <p>Your trainer will be available again after the holiday.</p>
                </>

              ) : currentTrainer ? (

                <>
                  <span className="trainer-availability-eyebrow">Trainer available</span>
                  <h3>{currentTrainer.user?.firstName} {currentTrainer.user?.lastName}</h3>
                  <p className="trainer-specialization">{currentTrainer.specialization || "Fitness coach"}</p>
                  <p className="trainer-availability-status available"><span>●</span> Available</p>
                  <p>Your trainer is available to support you.</p>
                </>

              ) : !membership ? (

                <>
                  <span className="trainer-availability-eyebrow">Membership required</span>
                  <h3>Membership Required</h3>
                  <p>You need an active membership with trainer support to hire a trainer.</p>
                  <Link to="/subscriptions" className="btn btn-warning mt-2">View Membership Plans</Link>
                </>

              ) : membership.trainerSupport ? (

                <>
                  <span className="trainer-availability-eyebrow">Hire a trainer</span>
                  <h3>Hire a Trainer</h3>
                  <p>You don't have a trainer yet.</p>
                  <Link to="/find-trainer" className="btn btn-warning mt-2">Hire a Trainer</Link>
                </>

              ) : (

                <>
                  <span className="trainer-availability-eyebrow">Trainer support unavailable</span>
                  <h3>Trainer Support Unavailable</h3>
                  <p>Your current membership does not include trainer support.</p>
                  <Link to="/subscriptions" className="btn btn-warning mt-2">Get Trainer Membership</Link>
                </>

              )}

            </div>

          </div>

        </div>

          {/* ================= MOTIVATION ================= */}

        <div className="row mt-4">

          <div className="col-12">

            <div className="motivation-card">

              <h3>
                Daily Motivation
              </h3>

              <p>

                "Success starts with self-discipline.
                Push yourself because nobody else is
                going to do it for you."

              </p>

              {/* ================= WATER ================= */}

              <div className="water-box">

                <h5>
                  Daily Water Goal
                </h5>

                <div className="progress mt-3">

                  <div
                    className="progress-bar bg-info"
                    style={{
                      width:
                        `${Math.min(
                          (water / 3000) * 100,
                          100
                        )}%`,
                    }}
                  >

                    {Math.round(
                      (water / 3000) * 100
                    )}%

                  </div>

                </div>

                <small>

                  {(water / 1000).toFixed(1)}
                  L / 3L Completed

                </small>

                <div className="mt-3">

                  <button
                    className="btn btn-outline-light btn-sm me-2"
                    onClick={() => addWaterIntake(-250)}
                    disabled={
                      water <= 0 ||
                      waterUpdating
                    }
                  >
                    -250 ml
                  </button>

                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() =>
                      addWaterIntake(250)
                    }
                    disabled={waterUpdating}
                  >
                    +250 ml
                  </button>

                  <button
                    className="btn btn-info btn-sm"
                    onClick={() =>
                      addWaterIntake(500)
                    }
                    disabled={waterUpdating}
                  >
                    +500 ml
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= DASHBOARD STATISTICS ================= */}

        <div className="row mt-5 g-4">

          {/* CALORIES */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Calories Burned
              </h5>

              <h2>
                {totalCalories} kcal
              </h2>

              <small>
                Total Calories Burned
              </small>

            </div>

          </div>

          {/* MEMBERSHIP */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Membership
              </h5>

              <h2>

                {subscription
                  ? subscription.membershipName
                  : "No Active Plan"}

              </h2>

              <small>

                {subscription
                  ? `Expires: ${subscription.endDate}`
                  : "Purchase a membership"}

              </small>

            </div>

          </div>

          {/* WEEKLY PROGRESS */}

          <div className="col-md-4">

            <div className="stats-card">

              <div className="stats-icon">
              </div>

              <h5>
                Weekly Progress
              </h5>

              <h2>
                {weeklyProgress}%
              </h2>

              <small>

                {completedWorkouts} / {TOTAL_WORKOUTS}
                {" "}Workouts Completed

              </small>

            </div>

          </div>

        </div>

        {/* ================= RECOMMENDED WORKOUTS ================= */}

        <div className="mt-5">

          <h2 className="text-center text-white mb-5">
            Recommended Workouts
          </h2>

          <div className="row g-4">

            {/* CHEST */}

            <div className="col-md-4">

              <div className="stats-card">

                <div className="stats-icon">
                </div>

                <h4>
                  Chest Day
                </h4>

                <p>
                  Duration: 45 Minutes
                </p>

                <p>
                  Difficulty: Beginner
                </p>

                <Link
                  to="/workout"
                  className="btn btn-warning"
                >
                  Start Workout
                </Link>

              </div>

            </div>

            {/* LEGS */}

            <div className="col-md-4">

              <div className="stats-card">

                <div className="stats-icon">
                </div>

                <h4>
                  Leg Day
                </h4>

                <p>
                  Duration: 60 Minutes
                </p>

                <p>
                  Difficulty: Intermediate
                </p>

                <Link
                  to="/workout"
                  className="btn btn-warning"
                >
                  Start Workout
                </Link>

              </div>

            </div>

            {/* CARDIO */}

            <div className="col-md-4">

              <div className="stats-card">

                <div className="stats-icon">
                </div>

                <h4>
                  Cardio
                </h4>

                <p>
                  Duration: 30 Minutes
                </p>

                <p>
                  Difficulty: Beginner
                </p>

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

      </div>

      {/* ================= EDIT PROFILE MODAL ================= */}

      {editingProfile && (

        <div className="profile-modal-overlay">

          <div className="profile-modal">

            <button
              className="profile-modal-close"
              onClick={() => setEditingProfile(false)}
            >
              ×
            </button>

            <p className="profile-modal-eyebrow">
              FITLIFE PROFILE
            </p>

            <h2>
              Edit Profile
            </h2>

            <p className="profile-modal-subtitle">
              Update your personal and fitness information.
            </p>

            <form onSubmit={saveProfile}>

              <div className="profile-form-grid">

                {/* FIRST NAME */}

                <div className="profile-form-group">

                  <label>
                    First Name
                  </label>

                  <input
                    name="firstName"
                    value={editForm.firstName}
                    onChange={handleProfileChange}
                    required
                  />

                </div>

                {/* LAST NAME */}

                <div className="profile-form-group">

                  <label>
                    Last Name
                  </label>

                  <input
                    name="lastName"
                    value={editForm.lastName}
                    onChange={handleProfileChange}
                    required
                  />

                </div>

                {/* PHONE */}

                <div className="profile-form-group">

                  <label>
                    Phone
                  </label>

                  <input
                    name="phone"
                    value={editForm.phone}
                    onChange={handleProfileChange}
                    required
                  />

                </div>

                {/* AGE */}

                <div className="profile-form-group">

                  <label>
                    Age
                  </label>

                  <input
                    type="number"
                    name="age"
                    value={editForm.age}
                    onChange={handleProfileChange}
                  />

                </div>

                {/* HEIGHT */}

                <div className="profile-form-group">

                  <label>
                    Height (cm)
                  </label>

                  <input
                    type="number"
                    name="height"
                    value={editForm.height}
                    onChange={handleProfileChange}
                  />

                </div>

                {/* WEIGHT */}

                <div className="profile-form-group">

                  <label>
                    Weight (kg)
                  </label>

                  <input
                    type="number"
                    step="0.1"
                    name="weight"
                    value={editForm.weight}
                    onChange={handleProfileChange}
                  />

                </div>

                {/* GENDER */}

                <div className="profile-form-group">

                  <label>
                    Gender
                  </label>

                  <select
                    name="gender"
                    value={editForm.gender}
                    onChange={handleProfileChange}
                  >

                    <option value="">
                      Select Gender
                    </option>

                    <option value="MALE">
                      Male
                    </option>

                    <option value="FEMALE">
                      Female
                    </option>

                    <option value="OTHER">
                      Other
                    </option>

                  </select>

                </div>

                {/* FITNESS LEVEL */}

                <div className="profile-form-group">

                  <label>
                    Fitness Level
                  </label>

                  <select
                    name="fitnessLevel"
                    value={editForm.fitnessLevel}
                    onChange={handleProfileChange}
                  >

                    <option value="">
                      Select Level
                    </option>

                    <option value="BEGINNER">
                      Beginner
                    </option>

                    <option value="INTERMEDIATE">
                      Intermediate
                    </option>

                    <option value="ADVANCED">
                      Advanced
                    </option>

                  </select>

                </div>

                {/* FITNESS GOAL */}

                <div className="profile-form-group profile-full-width">

                  <label>
                    Fitness Goal
                  </label>

                  <select
                    name="goal"
                    value={editForm.goal}
                    onChange={handleProfileChange}
                  >

                    <option value="">
                      Select Goal
                    </option>

                    <option value="WEIGHT_LOSS">
                      Weight Loss
                    </option>

                    <option value="MUSCLE_GAIN">
                      Muscle Gain
                    </option>

                    <option value="MAINTENANCE">
                      Maintenance
                    </option>

                  </select>

                </div>

              </div>

              {/* MESSAGE */}

              {profileMessage && (

                <p className="profile-message">
                  {profileMessage}
                </p>

              )}

              {/* BUTTONS */}

              <div className="profile-modal-actions">

                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => setEditingProfile(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-warning"
                  disabled={savingProfile}
                >

                  {savingProfile
                    ? "Saving..."
                    : "Save Changes"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {removeTrainerOpen && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <h2>Remove Trainer?</h2>
            <p>Are you sure you want to remove your current trainer?</p>
            <div className="profile-modal-actions">
              <button className="btn btn-outline-light" onClick={() => setRemoveTrainerOpen(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={unlinkTrainer}>Remove Trainer</button>
            </div>
          </div>
        </div>
      )}

    </section>

  );
}

export default Dashboard;
