import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import MakeQuiz from "./pages/MakeQuiz";
import UserCreatedQuiz from "./pages/UserCreatedQuiz";
import SystemGeneratedQuiz from "./pages/SystemGeneratedQuiz";
import TakeQuiz from "./pages/TakeQuiz";
import QuizAttempt from "./pages/QuizAttempt";
import QuizResult from "./pages/QuizResult";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/admin-dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/user-dashboard",
    Component: UserDashboard,
  },
  {
    path: "/make-quiz",
    Component: MakeQuiz,
  },
  {
    path: "/make-quiz/user-created",
    Component: UserCreatedQuiz,
  },
  {
    path: "/make-quiz/system-generated",
    Component: SystemGeneratedQuiz,
  },
  {
    path: "/take-quiz",
    Component: TakeQuiz,
  },
  {
    path: "/quiz-attempt/:quizId",
    Component: QuizAttempt,
  },
  {
    path: "/quiz-result/:quizId",
    Component: QuizResult,
  },
]);