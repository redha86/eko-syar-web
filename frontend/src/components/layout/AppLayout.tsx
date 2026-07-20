import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Content } from "./Content";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

import { userMenu } from "@/config/menu";
import { LogoutDialog } from "../profile/LogoutDialog";
import { useAuthStore } from "@/store/auth.store";
import { logout } from "@/services/auth.service";

export function AppLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const { refreshToken, logout: logoutStore } = useAuthStore();
  const handleLogout = async () => {
    try {
      if (refreshToken) {
        await logout(refreshToken);
      }
    } catch {
      // Ignore backend logout failures and still clear local auth state.
    } finally {
      logoutStore();
      setLogoutOpen(false);
      navigate("/login", { replace: true });
    }
  };
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        <Sidebar
          menu={userMenu}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onLogout={() => setLogoutOpen(true)}
        />

        <LogoutDialog
          open={logoutOpen}
          onClose={() => setLogoutOpen(false)}
          onLogout={handleLogout}
        />

        <div className="flex min-h-screen flex-1 flex-col md:ml-64">
          <Topbar
            onMenuClick={() => setSidebarOpen(true)}

            onLogout={() => setLogoutOpen(true)}
          />

          <main className="flex-1 p-4 md:p-6">
            <Content>
              <Outlet />
            </Content>
          </main>
        </div>
      </div>
    </div>
  );
}