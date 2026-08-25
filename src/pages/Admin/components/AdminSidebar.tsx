import { User } from "@/types";
import ShieldLogo from "@/components/common/ShieldLogo";

export type AdminSection = "dashboard" | "notices" | "receipts" | "users";

interface NavItem {
  id: AdminSection;
  label: string;
  icon: string;
}

export const ADMIN_NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Resumen",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    id: "notices",
    label: "Publicar Aviso",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    id: "receipts",
    label: "Cargar Recibos",
    icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
  },
  {
    id: "users",
    label: "Personal",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
];

interface AdminSidebarProps {
  user: User;
  activeSection: AdminSection;
  onSelectSection: (section: AdminSection) => void;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export default function AdminSidebar({
  user,
  activeSection,
  onSelectSection,
  isOpen,
  onClose,
  onLogout,
}: AdminSidebarProps) {
  return (
    <>
      {/* Overlay en móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-[#1B2A4A] flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/10">
          <ShieldLogo size={36} />
          <p className="text-white/40 text-[10px] font-mono mt-2">Panel Administrativo · Córdoba</p>
        </div>

        {/* Chip de Usuario */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#C0281C] flex items-center justify-center text-white text-[12px] font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p
                className="text-white text-[12px] font-semibold leading-tight"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {user.name}
              </p>
              <p className="text-white/40 text-[10px] font-mono">Contaduría / Admin</p>
            </div>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {ADMIN_NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectSection(item.id);
                onClose();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-[13px] font-medium transition-colors text-left ${
                activeSection === item.id
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={item.icon} />
              </svg>
              {item.label}
              {activeSection === item.id && (
                <div className="ml-auto w-1 h-4 bg-[#C9A227] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Cerrar Sesión */}
        <div className="px-4 py-4 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 text-white/40 hover:text-white text-[12px] font-mono transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
