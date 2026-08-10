import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/common/Layout'
import Home from './components/pages/Home'
import Register from './components/pages/Register'
import Login from './components/pages/Login'
import Workout from './components/pages/Workout'
import Subscriptions from './components/pages/Subscriptions'
import Dashboard from "./components/pages/Dashboard";
import Payment from "./components/pages/Payment";
import WorkoutDetails from "./components/pages/WorkoutDetails";
import Adminpage from "./components/pages/Adminpage";
import Trainerpage from "./components/pages/Trainerpage";
import AdminRoute from "./components/common/AdminRoute";
import TrainerRoute from "./components/common/TrainerRoute";
import UserRoute from "./components/common/UserRoute";
import AdminMemberships from "./components/pages/AdminMemberships";
import AdminPayments from "./components/pages/AdminPayments";
import AdminReports from "./components/pages/AdminReports";
import TrainerMembers from "./components/pages/TrainerMembers";
import TrainerPlans from "./components/pages/TrainerPlans";
import TrainerProfile from "./components/pages/TrainerProfile";
import TrainerPlanner from "./components/pages/TrainerPlanner";
import FindTrainers from "./components/pages/FindTrainers";
import TrainerRequests from "./components/pages/TrainerRequests";
import Features from "./components/pages/Features";
import MembershipRoute from "./components/common/MembershipRoute";
import { MembershipProvider } from "./components/common/MembershipContext";
import ForgotPassword from "./components/pages/ForgotPassword";
import ResetPassword from './components/pages/ResetPassword'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
    { index: true, element: <Home /> },
{ path: "features", element: <Features /> },
    { path: "register", element: <Register /> },
    { path: "login", element: <Login /> },
    {
  path: "forgot-password",
  element: <ForgotPassword />
},

{
  path: "reset-password",
  element: <ResetPassword />
},
    {
  path: "workout",
  element: (
    <UserRoute>
      <MembershipRoute><Workout /></MembershipRoute>
    </UserRoute>
  )
},

{
  path: "subscriptions",
  element: (
    <UserRoute>
      <Subscriptions />
    </UserRoute>
  )
},
    {
  path: "dashboard",
  element: (
    <UserRoute>
      <Dashboard />
    </UserRoute>
  )
},
    {
    path: "admin",
    element: (
        <AdminRoute>
            <Adminpage />
        </AdminRoute>
    )
},
    { path: "admin/memberships", element: <AdminRoute><AdminMemberships /></AdminRoute> },
    { path: "admin/payments", element: <AdminRoute><AdminPayments /></AdminRoute> },
    { path: "admin/reports", element: <AdminRoute><AdminReports /></AdminRoute> },
    { path: "trainer", element: <TrainerRoute><Trainerpage /></TrainerRoute> },
    { path: "trainer/members", element: <TrainerRoute><TrainerMembers /></TrainerRoute> },
    { path: "trainer/plans", element: <TrainerRoute><TrainerPlans /></TrainerRoute> },
    { path: "trainer/profile", element: <TrainerRoute><TrainerProfile /></TrainerRoute> },
    { path: "trainer/planner", element: <TrainerRoute><TrainerPlanner /></TrainerRoute> },
    { path: "trainer/requests", element: <TrainerRoute><TrainerRequests /></TrainerRoute> },
    {
  path: "find-trainer",
  element: (
    <UserRoute>
      <MembershipRoute feature="trainer"><FindTrainers /></MembershipRoute>
    </UserRoute>
  )
},
    {
  path: "payment",
  element: (
    <UserRoute>
      <Payment />
    </UserRoute>
  )
},
    { path: "workout/:id", element: <UserRoute><MembershipRoute><WorkoutDetails /></MembershipRoute></UserRoute> }
]

  }
])

function App() {

  return (
    <>
      <MembershipProvider><RouterProvider router={router} /></MembershipProvider>
    </>
  )
}

export default App
