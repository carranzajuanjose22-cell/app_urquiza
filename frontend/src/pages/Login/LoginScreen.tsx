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
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      {/* Top accent strip */}
      <div
        className="h-1.5 w-full"
        style={{ background: "linear-gradient(90deg, #1B2A4A 0%, #C0281C 50%, #C9A227 100%)" }}
      />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Logo block */}
          <div className="flex flex-col items-center mb-10">
            <ShieldLogo size={52} />
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C0281C] font-mono mt-4">
              Provincia de Córdoba
            </p>
          </div>

          {/* Card */}
          <div className="bg-white rounded-sm shadow-sm border border-[#E2E6EC] p-8">
            <h3 className="text-[13px] font-semibold text-[#1B2A4A] tracking-wide uppercase mb-6 font-mono">
              Acceso al sistema
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5 font-mono">
                  Usuario / DNI
                </label>
                <input
                  type="text"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  placeholder="Ej: 28445112"
                  className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] placeholder-[#C0C8D4] focus:outline-none focus:border-[#1B2A4A] transition-colors font-body bg-[#F8F9FA]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5 font-mono">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-[#E2E6EC] rounded-sm px-3.5 py-2.5 text-[14px] text-[#1B2A4A] placeholder-[#C0C8D4] focus:outline-none focus:border-[#1B2A4A] transition-colors font-body bg-[#F8F9FA]"
                />
              </div>

              {error && (
                <p className="text-[12px] text-[#C0281C] font-medium">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B2A4A] text-white font-semibold py-2.5 rounded-sm text-[14px] hover:bg-[#243660] active:bg-[#111d33] transition-colors disabled:opacity-60 mt-2 cursor-pointer"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {loading ? "Verificando..." : "Ingresar"}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#E2E6EC]">
              <p className="text-[11px] text-[#9CA3AF] text-center font-mono">
                Demo: <span className="text-[#1B2A4A] font-medium">12345678</span> o{" "}
                <span className="text-[#1B2A4A] font-medium">admin</span> — cualquier contraseña
              </p>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#9CA3AF] mt-6 font-mono">
            Sistema de Gestión Institucional · 2026
          </p>
        </div>
      </div>
    </div>
  );
}
