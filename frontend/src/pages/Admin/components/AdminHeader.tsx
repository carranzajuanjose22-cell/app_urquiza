import { ADMIN_NAV_ITEMS, AdminSection } from "./AdminSidebar";

interface AdminHeaderProps {
  activeSection: AdminSection;
  onOpenSidebar: () => void;
}

export default function AdminHeader({ activeSection, onOpenSidebar }: AdminHeaderProps) {
  const currentTitle = ADMIN_NAV_ITEMS.find((n) => n.id === activeSection)?.label || "Panel";

  return (
    <header className="bg-white border-b border-[#E2E6EC] px-6 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden text-[#1B2A4A] p-1 -ml-1 rounded hover:bg-gray-100 transition-colors"
          onClick={onOpenSidebar}
          aria-label="Abrir menú"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <h1 className="text-[18px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {currentTitle}
          </h1>
          <p className="text-[11px] font-mono text-[#9CA3AF]">
            Instituto Mixto Secundario Justo José de Urquiza
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-mono text-[#9CA3AF] hidden sm:block">
          {new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })}
        </span>
        <div className="flex items-center gap-1.5" title="Sistema en línea">
          <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-600 hidden md:inline">En línea</span>
        </div>
      </div>
    </header>
  );
}
