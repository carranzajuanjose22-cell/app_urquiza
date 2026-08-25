import { useState } from "react";
import { RECEIPTS } from "@/data/mockData";

export default function ReceiptsView() {
  const years = [2026, 2025];
  const [selectedYear, setSelectedYear] = useState(2026);
  const filtered = RECEIPTS.filter((r) => r.year === selectedYear);

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <p className="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider">Sección</p>
        <h2 className="text-[20px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Mis Recibos
        </h2>
      </div>

      {/* Year filter */}
      <div className="flex gap-2 mb-5">
        {years.map((y) => (
          <button
            key={y}
            onClick={() => setSelectedYear(y)}
            className={`px-4 py-1.5 text-[12px] font-semibold font-mono rounded-sm border transition-colors ${
              selectedYear === y
                ? "bg-[#1B2A4A] text-white border-[#1B2A4A]"
                : "bg-white text-[#6B7280] border-[#E2E6EC] hover:border-[#1B2A4A]"
            }`}
          >
            {y}
          </button>
        ))}
      </div>

      {/* Summary card */}
      <div className="bg-[#1B2A4A] rounded-sm px-4 py-4 mb-5">
        <p className="text-white/60 text-[11px] font-mono uppercase tracking-wider mb-0.5">Período seleccionado</p>
        <p className="text-white text-[22px] font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {selectedYear}
        </p>
        <p className="text-white/60 text-[11px] font-mono mt-1">{filtered.length} recibos disponibles</p>
      </div>

      {/* Receipt list */}
      <div className="space-y-2">
        {filtered.map((receipt) => (
          <div
            key={receipt.id}
            className="bg-white border border-[#E2E6EC] rounded-sm px-4 py-3.5 flex items-center justify-between"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p
                  className="text-[14px] font-semibold text-[#1B2A4A]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {receipt.month} {receipt.year}
                </p>
                <span className="text-[10px] font-mono bg-[#C9A227]/10 text-[#8B6E0B] px-1.5 py-0.5 rounded-sm">
                  Disponible
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#6B7280]">
                Bruto: <span className="text-[#1B2A4A] font-medium">{receipt.gross}</span>
                <span className="mx-2 text-[#E2E6EC]">|</span>
                Neto: <span className="text-[#1B2A4A] font-medium">{receipt.net}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 ml-3">
              <button
                aria-label="Ver recibo"
                className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1B2A4A] border border-[#E2E6EC] rounded-sm hover:border-[#1B2A4A] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
              <button
                aria-label="Descargar recibo"
                className="w-8 h-8 flex items-center justify-center bg-[#C0281C] text-white rounded-sm hover:bg-[#d63d30] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path
                    d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-6" />
    </div>
  );
}
