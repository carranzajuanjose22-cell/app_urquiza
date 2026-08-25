import React, { useState, useRef, useEffect } from "react";
import { AdminUser } from "@/types";
import { usersService } from "@/services/users.service";
import { receiptsService } from "@/services/receipts.service";

const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export default function ReceiptUploadSection() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("Agosto");
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadDone, setUploadDone] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    usersService.getUsers().then(setUsers);
  }, []);

  const handleSingleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    setIsUploading(true);
    try {
      await receiptsService.uploadReceipt({
        userId: selectedUser,
        month: selectedMonth,
        year: selectedYear,
        file: selectedFile || undefined,
      });

      setUploadDone(true);
      setTimeout(() => setUploadDone(false), 3500);
      setSelectedUser("");
      setSelectedFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Formulario de carga individual */}
      <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
        <div className="px-6 py-5 border-b border-[#E2E6EC]">
          <h2 className="text-[15px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Cargar Recibo de Sueldo
          </h2>
          <p className="text-[12px] font-mono text-[#9CA3AF] mt-0.5">
            Suba el PDF del recibo y asócielo al empleado y período correspondiente.
          </p>
        </div>

        {uploadDone && (
          <div className="mx-6 mt-5 px-4 py-3 bg-[#C9A227]/10 border border-[#C9A227]/30 rounded-sm flex items-center gap-3 animate-fade-in">
            <div className="w-5 h-5 rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-[13px] font-medium text-[#1B2A4A]">Recibo cargado correctamente al sistema.</p>
          </div>
        )}

        <form onSubmit={handleSingleUpload} className="p-6 space-y-5">
          <div>
            <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
              Empleado
            </label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] transition-colors bg-[#F8F9FA] cursor-pointer"
              required
            >
              <option value="">Seleccionar empleado...</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} — DNI {u.dni} ({u.role})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                Mes
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] bg-[#F8F9FA] cursor-pointer"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                Año
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] bg-[#F8F9FA] cursor-pointer"
              >
                <option value={2026}>2026</option>
                <option value={2025}>2025</option>
              </select>
            </div>
          </div>

          {/* Drop zone */}
          <div>
            <label className="block text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
              Archivo PDF
            </label>
            <div
              className="border-2 border-dashed border-[#E2E6EC] rounded-sm p-8 text-center cursor-pointer hover:border-[#1B2A4A] transition-colors bg-[#F8F9FA]/50"
              onClick={() => fileRef.current?.click()}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.5"
                className="mx-auto mb-3"
              >
                <path
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {selectedFile ? (
                <div>
                  <p className="text-[13px] font-semibold text-[#1B2A4A]">{selectedFile.name}</p>
                  <p className="text-[11px] font-mono text-[#22c55e] mt-1">Archivo seleccionado</p>
                </div>
              ) : (
                <div>
                  <p className="text-[13px] font-medium text-[#1B2A4A]">Clic para seleccionar o arrastrar PDF</p>
                  <p className="text-[11px] font-mono text-[#9CA3AF] mt-1">Solo archivos .PDF · Máx. 10 MB</p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isUploading}
              className="bg-[#1B2A4A] text-white font-semibold px-6 py-2.5 rounded-sm text-[14px] hover:bg-[#243660] transition-colors disabled:opacity-50 cursor-pointer"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {isUploading ? "Cargando..." : "Cargar Recibo"}
            </button>
          </div>
        </form>
      </div>

      {/* Carga masiva & Lista de estado */}
      <div className="space-y-5">
        {/* Carga masiva */}
        <div className="bg-[#1B2A4A] rounded-sm p-5 shadow-xs">
          <p className="text-white/60 text-[10px] font-mono uppercase tracking-wider mb-1">Carga Masiva</p>
          <h3 className="text-white text-[15px] font-bold mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Subir todos los recibos a la vez
          </h3>
          <p className="text-white/60 text-[12px] font-mono mb-4 leading-relaxed">
            Comprima todos los PDFs en un archivo .ZIP nombrando cada archivo con el DNI del empleado (ej:{" "}
            <span className="text-white font-mono">28445112.pdf</span>). El sistema los asociará automáticamente.
          </p>
          <input ref={zipRef} type="file" accept=".zip" className="hidden" />
          <button
            onClick={() => zipRef.current?.click()}
            className="bg-[#C9A227] text-[#1B2A4A] font-semibold px-4 py-2 rounded-sm text-[13px] hover:bg-[#e6bb3f] transition-colors cursor-pointer"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Cargar archivo .ZIP
          </button>
        </div>

        {/* Tabla de estado mensual */}
        <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
          <div className="px-5 py-4 border-b border-[#E2E6EC] flex items-center justify-between">
            <h3 className="text-[13px] font-mono font-semibold text-[#1B2A4A] uppercase tracking-wide">
              Estado — Agosto 2026
            </h3>
            <span className="text-[11px] font-mono text-[#9CA3AF]">{users.length} empleados</span>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {users.map((u, i) => (
              <div key={u.id} className="px-5 py-3 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <p className="text-[13px] font-medium text-[#1B2A4A]">{u.name}</p>
                  <p className="text-[11px] font-mono text-[#9CA3AF]">DNI {u.dni}</p>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-sm ${
                    i < 5 ? "bg-[#C9A227]/10 text-[#8B6E0B]" : "bg-[#C0281C]/10 text-[#C0281C]"
                  }`}
                >
                  {i < 5 ? "Cargado" : "Pendiente"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
