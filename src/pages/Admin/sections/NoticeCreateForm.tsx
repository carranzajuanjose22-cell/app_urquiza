import React, { useState } from "react";
import { NoticeCategory } from "@/types";
import { noticesService } from "@/services/notices.service";

export default function NoticeCreateForm() {
  const [noticeForm, setNoticeForm] = useState({
    title: "",
    body: "",
    category: "comunicado" as NoticeCategory,
    author: "Cont. Laura Méndez",
    authorRole: "Contaduría",
  });
  const [noticeSubmitted, setNoticeSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNoticeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await noticesService.createNotice(noticeForm);
      setNoticeSubmitted(true);
      setTimeout(() => setNoticeSubmitted(false), 3500);
      setNoticeForm({
        title: "",
        body: "",
        category: "comunicado",
        author: "Cont. Laura Méndez",
        authorRole: "Contaduría",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      {noticeSubmitted && (
        <div className="mb-5 px-4 py-3 bg-[#1B2A4A]/5 border border-[#1B2A4A]/20 rounded-sm flex items-center gap-3 animate-fade-in">
          <div className="w-5 h-5 rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-[13px] font-medium text-[#1B2A4A]">
            Aviso publicado correctamente en el muro institucional.
          </p>
        </div>
      )}

      <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
        <div className="px-6 py-5 border-b border-[#E2E6EC]">
          <h2 className="text-[15px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Nuevo Aviso Institucional
          </h2>
          <p className="text-[12px] font-mono text-[#9CA3AF] mt-0.5">
            El aviso se publicará de inmediato en el muro visible para todo el personal docente y no docente.
          </p>
        </div>

        <form onSubmit={handleNoticeSubmit} className="p-6 space-y-5">
          {/* Tipo de comunicación */}
          <div>
            <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
              Tipo de comunicación
            </label>
            <div className="flex gap-2 flex-wrap">
              {(["comunicado", "urgente", "informativo"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNoticeForm((f) => ({ ...f, category: cat }))}
                  className={`px-3 py-1.5 text-[12px] font-mono capitalize border rounded-sm transition-colors cursor-pointer ${
                    noticeForm.category === cat
                      ? cat === "urgente"
                        ? "bg-[#C0281C] text-white border-[#C0281C]"
                        : cat === "informativo"
                        ? "bg-[#C9A227] text-white border-[#C9A227]"
                        : "bg-[#1B2A4A] text-white border-[#1B2A4A]"
                      : "bg-white text-[#6B7280] border-[#E2E6EC] hover:border-[#1B2A4A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Título */}
          <div>
            <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
              Título
            </label>
            <input
              type="text"
              value={noticeForm.title}
              onChange={(e) => setNoticeForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Ej: Reunión de Padres — 2° Año"
              className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] transition-colors bg-[#F8F9FA]"
              required
            />
          </div>

          {/* Autor y Rol */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                Autor / Firmante
              </label>
              <input
                type="text"
                value={noticeForm.author}
                onChange={(e) => setNoticeForm((f) => ({ ...f, author: e.target.value }))}
                className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] transition-colors bg-[#F8F9FA]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                Cargo / Área
              </label>
              <input
                type="text"
                value={noticeForm.authorRole}
                onChange={(e) => setNoticeForm((f) => ({ ...f, authorRole: e.target.value }))}
                className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] transition-colors bg-[#F8F9FA]"
              />
            </div>
          </div>

          {/* Cuerpo */}
          <div>
            <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
              Cuerpo del mensaje
            </label>
            <textarea
              value={noticeForm.body}
              onChange={(e) => setNoticeForm((f) => ({ ...f, body: e.target.value }))}
              placeholder="Escriba el contenido completo del comunicado aquí..."
              rows={6}
              className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] transition-colors bg-[#F8F9FA] resize-none leading-relaxed"
              required
            />
          </div>

          {/* Botones de acción */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#C0281C] text-white font-semibold px-6 py-2.5 rounded-sm text-[14px] hover:bg-[#d63d30] transition-colors disabled:opacity-50 cursor-pointer"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {isSubmitting ? "Publicando..." : "Publicar en el Muro"}
            </button>
            <button
              type="button"
              onClick={() =>
                setNoticeForm({
                  title: "",
                  body: "",
                  category: "comunicado",
                  author: "Cont. Laura Méndez",
                  authorRole: "Contaduría",
                })
              }
              className="border border-[#E2E6EC] text-[#6B7280] font-medium px-4 py-2.5 rounded-sm text-[14px] hover:border-[#1B2A4A] hover:text-[#1B2A4A] transition-colors cursor-pointer"
            >
              Limpiar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
