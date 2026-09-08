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
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col font-body text-[#1B2A4A] overflow-x-hidden">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200/90 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo & Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <ShieldLogo size={32} />
            <div className="hidden sm:block min-w-0 border-l border-gray-200 pl-3">
              <h1 className="text-[14px] font-bold text-[#1B2A4A] leading-tight font-sans truncate">
                Instituto Justo José de Urquiza
              </h1>
              <p className="text-[11px] font-medium text-[#6B7280]">
                Sistema de Gestión Institucional
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 h-full">
            <button
              onClick={() => onNavigate("bulletin")}
              className={`h-full px-5 flex items-center gap-2 text-[14px] font-medium transition-colors border-b-2 ${
                currentView === "bulletin"
                  ? "border-[#1B2A4A] text-[#1B2A4A] font-semibold"
                  : "border-transparent text-gray-500 hover:text-[#1B2A4A] hover:border-gray-300"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l5 5v11a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 4v5h5M7 13h10M7 17h7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Muro de Avisos</span>
            </button>

            <button
              onClick={() => onNavigate("receipts")}
              className={`h-full px-5 flex items-center gap-2 text-[14px] font-medium transition-colors border-b-2 ${
                currentView === "receipts"
                  ? "border-[#1B2A4A] text-[#1B2A4A] font-semibold"
                  : "border-transparent text-gray-500 hover:text-[#1B2A4A] hover:border-gray-300"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="5" y="2" width="14" height="20" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 7h6M9 11h6M9 15h4" strokeLinecap="round" />
              </svg>
              <span>Mis Recibos</span>
            </button>
          </div>

          {/* User Profile & Actions */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200/80 rounded-full px-3 py-1">
              <div
                className="w-7 h-7 rounded-full bg-[#1B2A4A] text-white flex items-center justify-center text-[12px] font-bold shadow-xs"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {user.name.charAt(0)}
              </div>
              <span className="text-[13px] font-medium text-[#1B2A4A] hidden lg:inline max-w-[140px] truncate">
                {user.name}
              </span>
            </div>

            <button
              onClick={onLogout}
              className="text-[12px] font-medium text-gray-500 hover:text-[#C0281C] hover:bg-red-50 border border-transparent hover:border-red-100 rounded-md px-2.5 py-1.5 transition-colors cursor-pointer"
              title="Cerrar sesión"
            >
              Salir
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden border-t border-gray-100 bg-white">
          <button
            onClick={() => onNavigate("bulletin")}
            className={`flex-1 py-2.5 text-[13px] font-medium text-center border-b-2 transition-colors ${
              currentView === "bulletin"
                ? "border-[#1B2A4A] text-[#1B2A4A] font-semibold bg-slate-50/50"
                : "border-transparent text-gray-500"
            }`}
          >
            Muro de Avisos
          </button>
          <button
            onClick={() => onNavigate("receipts")}
            className={`flex-1 py-2.5 text-[13px] font-medium text-center border-b-2 transition-colors ${
              currentView === "receipts"
                ? "border-[#1B2A4A] text-[#1B2A4A] font-semibold bg-slate-50/50"
                : "border-transparent text-gray-500"
            }`}
          >
            Mis Recibos
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 md:py-8">
        <div className="bg-white rounded-xl border border-gray-200/80 shadow-xs p-5 sm:p-8 md:p-10 min-h-[75vh]">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-4 text-center text-[12px] text-gray-400 font-mono">
        Instituto Mixto Secundario Justo José de Urquiza · Sistema de Gestión
      </footer>
    </div>
  );
}
