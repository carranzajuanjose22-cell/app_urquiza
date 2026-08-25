import { useState } from "react";
import { User } from "@/types";
import AdminSidebar, { AdminSection } from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminDashboard from "./sections/AdminDashboard";
import NoticeCreateForm from "./sections/NoticeCreateForm";
import ReceiptUploadSection from "./sections/ReceiptUploadSection";
import UserManagementSection from "./sections/UserManagementSection";

interface AdminPanelProps {
  user: User;
  onLogout: () => void;
}

export default function AdminPanel({ user, onLogout }: AdminPanelProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
      {/* Barra lateral */}
      <AdminSidebar
        user={user}
        activeSection={activeSection}
        onSelectSection={(section) => setActiveSection(section)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={onLogout}
      />

      {/* Área de contenido principal */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Cabecera */}
        <AdminHeader
          activeSection={activeSection}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        {/* Vistas según sección activa */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeSection === "dashboard" && (
            <AdminDashboard onNavigate={(sec) => setActiveSection(sec)} />
          )}

          {activeSection === "notices" && <NoticeCreateForm />}

          {activeSection === "receipts" && <ReceiptUploadSection />}

          {activeSection === "users" && <UserManagementSection />}
        </main>
      </div>
    </div>
  );
}
