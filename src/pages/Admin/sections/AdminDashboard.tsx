import { useEffect, useState } from "react";
import { Notice, AdminUser } from "@/types";
import { noticesService } from "@/services/notices.service";
import { usersService } from "@/services/users.service";
import CategoryBadge from "@/components/common/CategoryBadge";
import { AdminSection } from "../components/AdminSidebar";

interface AdminDashboardProps {
  onNavigate: (section: AdminSection) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);

  useEffect(() => {
    noticesService.getNotices().then(setNotices);
    usersService.getUsers().then(setUsers);
  }, []);

  const stats = [
    {
      label: "Personal Activo",
      value: users.length.toString(),
      sub: "docentes y no docentes",
      color: "#1B2A4A",
    },
    {
      label: "Avisos Publicados",
      value: notices.length.toString(),
      sub: "este ciclo lectivo",
      color: "#C0281C",
    },
    {
      label: "Recibos Cargados",
      value: "94",
      sub: "agosto 2026",
      color: "#C9A227",
    },
    {
      label: "Pendientes",
      value: "3",
      sub: "recibos sin cargar",
      color: "#6B7280",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-[#E2E6EC] rounded-sm p-5 shadow-xs">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-2">{stat.label}</p>
            <p
              className="text-[32px] font-bold leading-none mb-1"
              style={{ color: stat.color, fontFamily: "'DM Sans', sans-serif" }}
            >
              {stat.value}
            </p>
            <p className="text-[11px] font-mono text-[#9CA3AF]">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Resúmenes */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Últimos Avisos */}
        <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
          <div className="px-5 py-4 border-b border-[#E2E6EC] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-[#1B2A4A] font-mono uppercase tracking-wide">
              Últimos Avisos Publicados
            </h3>
            <button
              onClick={() => onNavigate("notices")}
              className="text-[11px] font-mono text-[#C0281C] hover:underline"
            >
              + Publicar
            </button>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {notices.slice(0, 4).map((n) => (
              <div key={n.id} className="px-5 py-3 flex items-start gap-3 hover:bg-slate-50/50 transition-colors">
                <CategoryBadge category={n.category} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-[#1B2A4A] truncate">{n.title}</p>
                  <p className="text-[11px] font-mono text-[#9CA3AF]">
                    {n.date} · {n.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal & Recibos */}
        <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
          <div className="px-5 py-4 border-b border-[#E2E6EC] flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-[#1B2A4A] font-mono uppercase tracking-wide">
              Estado de Recibos — Agosto 2026
            </h3>
            <button
              onClick={() => onNavigate("receipts")}
              className="text-[11px] font-mono text-[#C0281C] hover:underline"
            >
              + Cargar
            </button>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {users.slice(0, 5).map((u) => (
              <div key={u.id} className="px-5 py-3 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <p className="text-[13px] font-medium text-[#1B2A4A]">{u.name}</p>
                  <p className="text-[11px] font-mono text-[#9CA3AF]">
                    DNI {u.dni} · {u.role}
                  </p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#C9A227]/10 text-[#8B6E0B] rounded-sm">
                  Cargado
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
