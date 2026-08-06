import axios from "axios";

// ======================
// Axios Instance
// ======================

const API = axios.create({
  baseURL: "http://localhost:8080/api",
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

export const deleteUser = (id) =>
  API.delete(`/users/${id}`);

// ======================
// TRAINERS
// ======================

export const registerTrainer = (data) =>
  API.post("/trainers/register", data);

export const getAllTrainers = () =>
  API.get("/trainers");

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

export const getWorkoutById = (id) =>
  API.get(`/workouts/${id}`);

export const getTrainerWorkouts = (trainerId) =>
  API.get(`/workouts/trainer/${trainerId}`);

export const updateWorkout = (id, data) =>
  API.put(`/workouts/${id}`, data);

export const deleteWorkout = (id) =>
  API.delete(`/workouts/${id}`);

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