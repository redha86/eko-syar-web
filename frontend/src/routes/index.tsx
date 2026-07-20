import { createBrowserRouter, Navigate } from "react-router-dom";

import AuthLayout from "@/layouts/AuthLayout";
import AdminLayout from "@/layouts/AdminLayout";
import StudentManagementPage from "@/pages/admin/StudentManagementPage";
import ModuleManagementPage from "@/pages/admin/ModuleManagementPage";
import QuizManagementPage from "@/pages/admin/QuizManagementPage";
import PackageManagementPage from "@/pages/admin/PackageManagementPage";
import TransactionManagementPage from "@/pages/admin/TransactionManagementPage";
import CertificateManagementPage from "@/pages/admin/CertificateManagementPage";
import AdminLeaderboardPage from "@/pages/admin/AdminLeaderboardPage";
import PaymentSettingsPage from "@/pages/admin/PaymentSettingsPage";
import SettingsPage from "@/pages/admin/SettingsPage";
import LoginPage from "@/components/auth/LoginPage";
import RegisterPage from "@/components/auth/RegisterPage";
import DashboardPage from "@/components/dashboard/DashboardPage";
import AdminDashboardPage from "@/pages/admin/AdminDashboardPage";
import { AppLayout } from "@/components/layout/AppLayout";
import ForgotPasswordPage from "@/components/auth/ForgotPasswordPage";
import ModulePage from "@/components/modules/ModulePage";
import ModuleDetailPage from "@/components/modules/ModuleDetailPage";
import PPTViewerPage from "@/components/ppt/PPTViewerPage";
import QuizPage from "@/components/quiz/QuizPage";
import QuizResultPage from "@/components/quiz/QuizResultPage";
import ActivityPage from "@/pages/activity/ActivityPage";
import LeaderboardPage from "@/components/leaderboard/LeaderboardPage";
import PackagePage from "@/components/package/PackagePage";
import PackageDetailPage from "@/pages/package/PackageDetailPage";
import CheckoutPage from "@/pages/package/CheckoutPage";
import ProfilePage from "@/pages/profile/ProfilePage";
import CertificatePage from "@/pages/certificate/CertificatePage";
import CertificateDetailPage from "@/pages/certificate/CertificateDetailPage";
import NotificationPage from "@/pages/notification/NotificationPage";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuthStore } from "@/store/auth.store";

const rootRedirect = () => {
  const { accessToken, user } = useAuthStore.getState();
  if (accessToken && user) {
    return user.role === "ADMIN" ? "/admin" : "/dashboard";
  }
  return "/login";
};

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to={rootRedirect()} replace />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["STUDENT"]} />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />
          },
          {
            path: "/modules",
            element: <ModulePage />,
          },
          {
            path: "/modules/:id",
            element: <ModuleDetailPage />
          },
          {
            path: "/modules/:id/learn",
            element: <PPTViewerPage />
          },
          {
            path: "/modules/:id/quiz",
            element: <QuizPage />,
          },
          {
            path: "/modules/:id/result",
            element: <QuizResultPage />,
          },
          {
            path: "/activity",
            element: <ActivityPage />,
          },
          {
            path: "/leaderboard",
            element: <LeaderboardPage />,
          },
          {
            path: "/packages",
            element: <PackagePage />,
          },
          {
            path: "/packages/:id",
            element: <PackageDetailPage />,
          },
          {
            path: "/packages/:id/checkout",
            element: <CheckoutPage />,
          },
          {
            path: "/profile",
            element: <ProfilePage />,
          },
          {
            path: "/certificates",
            element: <CertificatePage />,
          },
          {
            path: "/certificates/:id",
            element: <CertificateDetailPage />,
          },
          {
            path: "/notifications",
            element: <NotificationPage />,
          },
        ]
      }
    ]
  },

  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          {
            path: "students",
            element: <StudentManagementPage />,
          },
          {
            path: "modules",
            element: <ModuleManagementPage />,
          },
          {
            path: "quizzes",
            element: <QuizManagementPage />,
          },
          {
            path: "packages",
            element: <PackageManagementPage />,
          },
          {
            path: "transactions",
            element: <TransactionManagementPage />,
          },
          {
            path: "certificates",
            element: <CertificateManagementPage />,
          },
          {
            path: "certificates/:id",
            element: <CertificateDetailPage />,
          },
          {
            path: "leaderboard",
            element: <AdminLeaderboardPage />,
          },
          {
            path: "payment-settings",
            element: <PaymentSettingsPage />,
          },
          {
            path: "settings",
            element: <SettingsPage />,
          },
        ],
      }
    ]
  },
]);
