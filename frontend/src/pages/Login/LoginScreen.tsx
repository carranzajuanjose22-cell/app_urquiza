import React, { useState } from "react";
import ShieldLogo from "@/components/common/ShieldLogo";
import { useAuth } from "@/hooks/useAuth";

export default function LoginScreen() {
  const { login } = useAuth();
  const [dni, setDni] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!dni || !password) {
      setError("Complete todos los campos.");
      return;
    }
    setLoading(true);
    try {
      await login(dni, password);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Usuario o contraseña incorrectos.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col font-body text-[#1B2A4A]">
      {/* Top accent strip */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{ background: "linear-gradient(90deg, #1B2A4A 0%, #C0281C 50%, #C9A227 100%)" }}
      />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Header & Logo block */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="bg-white p-3 rounded-2xl shadow-xs border border-gray-200/80 mb-4">
              <ShieldLogo size={56} />
            </div>
            <h1
              className="text-xl font-bold text-[#1B2A4A] tracking-tight"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Instituto Justo José de Urquiza
            </h1>
            <p className="text-[12px] font-mono text-gray-500 uppercase tracking-widest mt-1">
              Provincia de Córdoba
            </p>
          </div>

          {/* Institutional Card */}
          <div className="bg-white rounded-xl shadow-xs border border-gray-200/80 p-8 sm:p-10">
            <div className="mb-6">
              <h2
                className="text-lg font-bold text-[#1B2A4A]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Acceso al Sistema
              </h2>
              {/* Short dark blue line */}
              <div className="w-10 h-1 bg-[#1B2A4A] rounded-full mt-2" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">
                  Usuario / DNI
                </label>
                <input
                  type="text"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  placeholder="Ej: 28445112"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#1B2A4A] placeholder-gray-400 focus:bg-white focus:border-[#1B2A4A] focus:ring-1 focus:ring-[#1B2A4A] focus:outline-none transition-all font-body bg-slate-50/60"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#1B2A4A] placeholder-gray-400 focus:bg-white focus:border-[#1B2A4A] focus:ring-1 focus:ring-[#1B2A4A] focus:outline-none transition-all font-body bg-slate-50/60"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-[12px] text-[#C0281C] font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C0281C]" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B2A4A] hover:bg-[#283C66] text-white font-semibold py-3 rounded-lg text-[14px] transition-all disabled:opacity-60 mt-3 cursor-pointer shadow-xs border-l-4 border-l-[#C0281C] active:scale-[0.99]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {loading ? "Verificando credenciales..." : "Ingresar al Portal"}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <p className="text-[12px] text-gray-400 text-center font-mono leading-relaxed">
                Demo: <span className="text-[#1B2A4A] font-semibold">12345678</span> (Docente) o{" "}
                <span className="text-[#1B2A4A] font-semibold">admin</span> (Administración)
              </p>
            </div>
          </div>

          <p className="text-center text-[12px] text-gray-400 mt-6 font-mono">
            Sistema de Gestión Institucional · 2026
          </p>
        </div>
      </div>
    </div>
  );
}
