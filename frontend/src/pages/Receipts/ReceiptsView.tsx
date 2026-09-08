import { useState } from "react";
import { RECEIPTS } from "@/data/mockData";

export default function ReceiptsView() {
  const years = [2026, 2025];
  const [selectedYear, setSelectedYear] = useState(2026);
  const filtered = RECEIPTS.filter((r) => r.year === selectedYear);

  return (
    <div className="space-y-6">
      {/* Title & Section Header */}
      <div>
        <span className="text-[12px] font-mono text-[#6B7280] uppercase tracking-wider block mb-1">
          Consulta de Sueldos y Haberes
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] tracking-tight"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Mis Recibos
        </h2>
        {/* Short decorative dark blue line */}
        <div className="w-12 h-1 bg-[#1B2A4A] rounded-full mt-2.5 mb-6" />
      </div>

      {/* Controls & Summary Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Year Filter Tabs */}
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-gray-500 font-mono mr-1">Año:</span>
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-4 py-2 text-[13px] font-semibold font-mono rounded-lg border transition-all cursor-pointer ${
                selectedYear === y
                  ? "bg-[#1B2A4A] text-white border-[#1B2A4A] shadow-xs"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#1B2A4A] hover:text-[#1B2A4A]"
              }`}
            >
              {y}
            </button>
          ))}
        </div>

        {/* Summary Card (Spans 2 cols on medium+) */}
        <div className="md:col-span-2 bg-[#1B2A4A] text-white rounded-xl p-5 shadow-xs flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/5 skew-x-12 pointer-events-none" />
          <div>
            <p className="text-white/70 text-[11px] font-mono uppercase tracking-wider">
              Período Lectivo Activo
            </p>
            <p
              className="text-2xl font-bold tracking-tight text-white mt-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Año {selectedYear}
            </p>
          </div>
          <div className="text-right">
            <span className="inline-block bg-[#C0281C] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full font-mono shadow-xs">
              {filtered.length} recibos
            </span>
            <p className="text-[11px] font-mono text-white/60 mt-1">Disponibles para descarga</p>
          </div>
        </div>
      </div>

      {/* Receipts List - Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {filtered.map((receipt) => (
          <div
            key={receipt.id}
            className="bg-white border border-gray-200/80 rounded-xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1B2A4A]" />
                  <h3
                    className="text-[17px] font-bold text-[#1B2A4A]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {receipt.month} {receipt.year}
                  </h3>
                </div>
                <span className="text-[11px] font-mono bg-amber-50 text-[#8B6E0B] border border-amber-200/60 px-2 py-0.5 rounded-md font-medium">
                  Disponible
                </span>
              </div>

              <div className="bg-slate-50 border border-gray-100 rounded-lg p-3 my-2 font-mono text-[12px] space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-500">Sueldo Bruto:</span>
                  <span className="font-semibold text-[#1B2A4A]">{receipt.gross}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200/60 pt-1">
                  <span className="text-gray-500">Sueldo Neto:</span>
                  <span className="font-bold text-[#C0281C]">{receipt.net}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-gray-100">
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-gray-700 hover:text-[#1B2A4A] border border-gray-200 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
                title="Ver recibo"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>Ver</span>
              </button>
              <button
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium bg-[#1B2A4A] hover:bg-[#283C66] text-white rounded-md shadow-xs transition-colors cursor-pointer border-l-2 border-l-[#C0281C]"
                title="Descargar PDF"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path
                    d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Descargar</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
