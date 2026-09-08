import { useState } from "react";
import { User } from "@/types";
import { NOTICES } from "@/data/mockData";
import CategoryBadge from "@/components/common/CategoryBadge";
import schoolLogo from "@/imports/image.png";

interface BulletinBoardProps {
  user: User;
}

export default function BulletinBoard({ user }: BulletinBoardProps) {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="space-y-6">
      {/* Title & Section Header */}
      <div>
        <span className="text-[12px] font-mono text-[#6B7280] uppercase tracking-wider block mb-1">
          Bienvenido/a, {user.name}
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] tracking-tight"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Muro de Avisos y Comunicaciones
        </h2>
        {/* Short decorative dark blue line */}
        <div className="w-12 h-1 bg-[#1B2A4A] rounded-full mt-2.5 mb-6" />
      </div>

      {/* Main Content Grid: Notices Feed + Historical Image Collage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left / Main Notices List (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-200/70">
            <span className="text-[12px] font-mono text-[#6B7280] uppercase tracking-wider">
              {NOTICES.length} publicaciones recientes
            </span>
            <span className="text-[11px] font-mono text-[#C0281C] font-semibold bg-red-50 px-2 py-0.5 rounded-full border border-red-100">
              Ciclo Lectivo 2026
            </span>
          </div>

          <div className="space-y-4">
            {NOTICES.map((notice) => {
              const isExpanded = expanded === notice.id;
              return (
                <div
                  key={notice.id}
                  className={`bg-white border rounded-lg overflow-hidden transition-all duration-200 ${
                    notice.category === "urgente"
                      ? "border-l-4 border-l-[#C0281C] border-gray-200/80 shadow-xs hover:shadow-md"
                      : notice.category === "informativo"
                      ? "border-l-4 border-l-[#C9A227] border-gray-200/80 shadow-xs hover:shadow-md"
                      : "border-l-4 border-l-[#1B2A4A] border-gray-200/80 shadow-xs hover:shadow-md"
                  }`}
                >
                  <button
                    className="w-full text-left px-5 py-4 cursor-pointer focus:outline-none"
                    onClick={() => setExpanded(isExpanded ? null : notice.id)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <CategoryBadge category={notice.category} />
                          <span className="text-[11px] font-mono text-gray-400">
                            {notice.date}
                          </span>
                        </div>
                        <h3
                          className="text-[16px] font-semibold text-[#1B2A4A] leading-snug hover:text-[#243660] transition-colors"
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {notice.title}
                        </h3>
                        <p className="text-[12px] text-[#6B7280] mt-1 font-mono">
                          {notice.author} · <span className="text-gray-400">{notice.authorRole}</span>
                        </p>
                      </div>
                      <div className="shrink-0 mt-1 flex items-center gap-2">
                        <span className="text-[11px] font-medium text-[#1B2A4A] hidden sm:inline-block">
                          {isExpanded ? "Ver menos" : "Ver detalle"}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center transition-transform duration-200 ${
                            isExpanded ? "rotate-180 bg-slate-200" : ""
                          }`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#1B2A4A"
                            strokeWidth="2"
                          >
                            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-3 border-t border-gray-100 bg-slate-50/40">
                      <p className="text-[14px] text-[#374151] leading-relaxed font-body">
                        {notice.body}
                      </p>
                      <div className="mt-4 pt-3 border-t border-gray-200/60 flex justify-end">
                        <button
                          onClick={() => setExpanded(null)}
                          className="text-[12px] font-medium text-[#1B2A4A] hover:text-[#C0281C] transition-colors cursor-pointer"
                        >
                          Cerrar comunicado
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Organic Vertical Image Collage (Historical & Institutional) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-50/70 border border-gray-200/70 rounded-xl p-5 shadow-xs">
            <h3
              className="text-[15px] font-bold text-[#1B2A4A] mb-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Identidad Institucional
            </h3>
            <p className="text-[12px] text-gray-500 mb-5 leading-relaxed">
              Memoria y patrimonio de nuestro instituto educativo.
            </p>

            {/* Organic Staggered Collage */}
            <div className="space-y-4 relative">
              {/* Photo Card 1 */}
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="overflow-hidden rounded-md bg-[#1B2A4A]/5 p-4 flex items-center justify-center">
                  <img
                    src={schoolLogo}
                    alt="Escudo Oficial Instituto Urquiza"
                    className="h-28 object-contain drop-shadow-sm"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#1B2A4A]">Escudo Oficial</span>
                  <span className="font-mono text-gray-400">Córdoba</span>
                </div>
              </div>

              {/* Photo Card 2 - Historical Campus Representation */}
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="h-32 bg-gradient-to-br from-[#1B2A4A] to-[#243660] rounded-md p-4 text-white flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 opacity-10">
                    <img src={schoolLogo} alt="" className="w-32 h-32 object-contain" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-[#C9A227] uppercase">
                    Patrimonio Histórico
                  </span>
                  <div>
                    <p className="text-[13px] font-bold leading-tight font-sans">
                      Edificio Central & Aulas Magna
                    </p>
                    <p className="text-[10px] text-white/70 font-mono mt-0.5">
                      Fundado para la excelencia educativa
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#1B2A4A]">Sede Principal</span>
                  <span className="font-mono text-[#C0281C] font-semibold">1968</span>
                </div>
              </div>

              {/* Photo Card 3 - Institutional Values Badge */}
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="bg-slate-100 rounded-md p-3.5 border border-dashed border-gray-300">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-[#C0281C]" />
                    <span className="text-[11px] font-bold text-[#1B2A4A] uppercase tracking-wider font-mono">
                      Comunidad Docente
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-600 leading-relaxed font-body">
                    Compromiso pedagógico y formación integral al servicio de nuestros estudiantes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
