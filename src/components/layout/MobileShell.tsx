import React from "react";
import { View, User } from "@/types";
import ShieldLogo from "@/components/common/ShieldLogo";

interface MobileShellProps {
  currentView: View;
  onNavigate: (v: View) => void;
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
}

export default function MobileShell({
  currentView,
  onNavigate,
  user,
  onLogout,
  children,
}: MobileShellProps) {
  return (
    <div className="flex flex-col h-screen bg-[#F8F9FA] max-w-md mx-auto">
      {/* Top bar */}
      <header className="bg-[#1B2A4A] px-4 py-3 flex items-center justify-between shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <ShieldLogo size={28} />
          <p className="text-white/50 text-[10px] font-mono">
            {currentView === "bulletin" ? "Muro de Avisos" : "Mis Recibos"}
          </p>
        </div>
        <button
          onClick={onLogout}
          className="text-white/60 hover:text-white text-[11px] font-mono transition-colors"
        >
          Salir
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom nav */}
      <nav className="bg-white border-t border-[#E2E6EC] flex shrink-0">
        <button
          onClick={() => onNavigate("bulletin")}
          className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors relative ${
            currentView === "bulletin" ? "text-[#1B2A4A]" : "text-[#9CA3AF]"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 12h18M3 6h18M3 18h12" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] font-semibold font-mono uppercase tracking-wide">Avisos</span>
          {currentView === "bulletin" && (
            <div className="absolute bottom-0 w-6 h-0.5 bg-[#C0281C]" />
          )}
        </button>
        <button
          onClick={() => onNavigate("receipts")}
          className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
            currentView === "receipts" ? "text-[#1B2A4A]" : "text-[#9CA3AF]"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M9 7h6M9 11h6M9 15h4" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] font-semibold font-mono uppercase tracking-wide">Recibos</span>
        </button>
        <button
          className="flex-1 py-3 flex flex-col items-center gap-1 text-[#9CA3AF]"
        >
          <div
            className="w-8 h-8 rounded-full bg-[#1B2A4A] flex items-center justify-center text-white text-[12px] font-bold"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {user.name.charAt(0)}
          </div>
        </button>
      </nav>
    </div>
  );
}
