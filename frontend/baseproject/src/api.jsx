import axios from "axios";

// ======================
// Axios Instance
// ======================

const API = axios.create({
  baseURL: "https://fitlife-gym-managment-website.onrender.com/api",
});

// ======================
// JWT Interceptor
// ======================

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ======================
// AUTH
// ======================

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const registerUser = (data) =>
  API.post("/auth/register", data);

// ======================
// USERS
// ======================

export const getAllUsers = () =>
  API.get("/users");

export const getUserById = (id) =>
  API.get(`/users/${id}`);

export const updateUser = (id, data) =>
  API.put(`/users/${id}`, data);

export const setUserActiveStatus = (id, active) =>
  API.patch(`/users/${id}/active`, { active });

export const deleteUser = (id) =>
  API.delete(`/users/${id}`);

export const promoteUserToAdmin = (id) =>
  API.put(`/users/${id}/promote-admin`);

// ======================
// TRAINERS
// ======================

export const registerTrainer = (data) =>
  API.post("/trainers/register", data);

export const getAllTrainers = () =>
  API.get("/trainers");
export const createTrainerRequest = (data) => API.post("/trainer-requests", data);
export const getTrainerRequests = (trainerId) => API.get(`/trainer-requests/trainer/${trainerId}`);
export const updateTrainerRequest = (id, data) => API.put(`/trainer-requests/${id}`, data);
export const createTrainerLeave = (data) => API.post("/trainer-leaves", data);
export const getTrainerMembers = (trainerId) => API.get("/trainer-requests/trainer/" + trainerId + "/members");
export const getMyTrainerMembers = () => API.get("/trainer-requests/my-members");
export const getMyTrainerRequest = () => API.get("/trainer-requests/me");
export const getAllTrainerRequests = () => API.get("/trainer-requests/admin");
export const removeTrainerMember = (requestId) => API.delete("/trainer-requests/" + requestId + "/member");
export const removeMyTrainer = (requestId) => API.delete("/trainer-requests/" + requestId + "/mine");
export const updateMemberFitnessLevel = (requestId, fitnessLevel) =>
  API.put(
    `/trainer-requests/${requestId}/fitness-level`,
    fitnessLevel,
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
export const getTrainerLeaves = () => API.get("/trainer-leaves");
export const updateTrainerLeave = (id, data) => API.put(`/trainer-leaves/${id}`, data);

export const getTrainerById = (id) =>
  API.get(`/trainers/${id}`);

export const updateTrainer = (id, data) =>
  API.put(`/trainers/${id}`, data);

export const deleteTrainer = (id) =>
  API.delete(`/trainers/${id}`);

// ======================
// WORKOUTS
// ======================

export const createWorkout = (data) =>
  API.post("/workouts", data);

export const getAllWorkouts = () =>
API.get("/workouts");

export const getTodayWorkout = () =>
API.get("/workouts/today");

export const getWorkoutById = (id) =>
API.get(`/workouts/${id}`);

export const getTrainerWorkouts = (trainerId) =>
  API.get(`/workouts/trainer/${trainerId}`);

export const getAvailableWorkoutsForTrainer = (trainerId) =>
  API.get(`/workouts/trainer/${trainerId}/available`);

export const updateWorkout = (id, data) =>
  API.put(`/workouts/${id}`, data);

export const deleteWorkout = (id) =>
  API.delete(`/workouts/${id}`);

// ======================
// WORKOUTS DETAILS
// ======================

export const getWorkoutExercises = (workoutId) =>
  API.get(`/workout-exercises/${workoutId}`);
export const addWorkoutExercise = (data) => API.post("/workout-exercises", data);
export const deleteWorkoutExercise = (id) => API.delete(`/workout-exercises/${id}`);

export const getWorkoutAssignments = (workoutId) => API.get(`/workout-assignments/${workoutId}`);
export const saveWorkoutAssignments = (workoutId, userIds) => API.put(`/workout-assignments/${workoutId}`, userIds);
export const assignWorkoutToUser = (data) => API.post("/workout-assignments", data);
export const getUserWorkoutAssignments = (userId) => API.get(`/workout-assignments/user/${userId}`);


// ======================
// MEMBERSHIPS
// ======================

export const createMembership = (data) =>
  API.post("/memberships", data);

export const getAllMemberships = () =>
  API.get("/memberships");

export const getMembershipById = (id) =>
  API.get(`/memberships/${id}`);

export const updateMembership = (id, data) =>
  API.put(`/memberships/${id}`, data);

export const deleteMembership = (id) =>
  API.delete(`/memberships/${id}`);

// ======================
// SUBSCRIPTIONS
// ======================

export const createSubscription = (data) =>
  API.post("/subscriptions", data);

export const getAllSubscriptions = () =>
  API.get("/subscriptions");

export const getSubscriptionById = (id) =>
  API.get(`/subscriptions/${id}`);

export const getSubscriptionsByUser = (userId) =>
  API.get(`/subscriptions/user/${userId}`);

export const cancelSubscription = (id) =>
  API.put(`/subscriptions/${id}/cancel`);

export const getActiveSubscription = (userId) =>
  API.get(`/subscriptions/active/${userId}`);

// ======================
// PAYMENTS
// ======================

export const createPayment = (data) =>
  API.post("/payments", data);

export const getAllPayments = () =>
  API.get("/payments");

export const getPaymentById = (id) =>
  API.get(`/payments/${id}`);

export const getPaymentsByUser = (userId) =>
  API.get(`/payments/user/${userId}`);

// ======================
// GYMS
// ======================

export const createGym = (data) =>
  API.post("/gyms", data);

export const getAllGyms = () =>
  API.get("/gyms");

export const getGymById = (id) =>
  API.get(`/gyms/${id}`);

export const updateGym = (id, data) =>
  API.put(`/gyms/${id}`, data);

export const deleteGym = (id) =>
  API.delete(`/gyms/${id}`);

// ======================

export default API;

// ======================
// WORKOUT HISTORY
// ======================

export const saveWorkoutHistory = (data) =>
  API.post("/workout-history", data);

export const getWorkoutHistory = (userId) =>
  API.get(`/workout-history/user/${userId}`);

export const getAllCompletedWorkouts = () =>
  API.get("/workout-history/completed");

export const getTotalCalories = (userId) =>
  API.get(`/workout-history/calories/${userId}`);

export const getCompletedWorkoutCount = (userId) =>
    API.get(`/workout-history/count/${userId}`);

export const getCompletedThisWeek = (userId) =>
    API.get(`/workout-history/completed-this-week/${userId}`);

// ======================
// WATER INTAKE
// ======================
export const getWater = (userId) =>
    API.get(`/water/${userId}`);

export const addWater = (data) =>
    API.post("/water", data);

// ======================
// RAZORPAY
// ======================

export const createRazorpayOrder = (data) =>
  API.post("/razorpay/create-order", data);

export const verifyRazorpayPayment = (data) =>
  API.post("/razorpay/verify", data);
