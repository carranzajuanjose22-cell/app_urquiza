import { useState } from "react";
import { View } from "@/types";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/hooks/useAuth";
import MobileShell from "@/components/layout/MobileShell";
import LoginScreen from "@/pages/Login/LoginScreen";
import BulletinBoard from "@/pages/Bulletin/BulletinBoard";
import ReceiptsView from "@/pages/Receipts/ReceiptsView";
import AdminPanel from "@/pages/Admin/AdminPanel";

function AppContent() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileView, setMobileView] = useState<View>("bulletin");

  if (!isAuthenticated || !user) {
    return <LoginScreen />;
  }

  if (user.role === "admin") {
    return <AdminPanel user={user} onLogout={logout} />;
  }

  return (
    <MobileShell
      currentView={mobileView}
      onNavigate={(v) => setMobileView(v)}
      user={user}
      onLogout={logout}
    >
      {mobileView === "bulletin" ? <BulletinBoard user={user} /> : <ReceiptsView />}
    </MobileShell>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
