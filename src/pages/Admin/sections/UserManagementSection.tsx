import React, { useState, useEffect } from "react";
import { AdminUser } from "@/types";
import { usersService } from "@/services/users.service";

export default function UserManagementSection() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", dni: "", role: "Docente" });

  useEffect(() => {
    usersService.getUsers().then(setUsers);
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.dni.includes(searchTerm) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.dni) return;

    const created = await usersService.createUser(newUser);
    setUsers((prev) => [...prev, created]);
    setNewUser({ name: "", dni: "", role: "Docente" });
    setShowAddModal(false);
  };

  const handleDeleteUser = async (id: number) => {
    if (confirm("¿Está seguro de que desea dar de baja a este usuario?")) {
      await usersService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="bg-white border border-[#E2E6EC] rounded-sm shadow-xs">
        {/* Cabecera de la sección */}
        <div className="px-6 py-5 border-b border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[15px] font-bold text-[#1B2A4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Personal Institucional
            </h2>
            <p className="text-[12px] font-mono text-[#9CA3AF]">{users.length} registros activos</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Buscar por nombre, DNI..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-[#E2E6EC] rounded-sm px-3 py-1.5 text-[13px] text-[#1B2A4A] focus:outline-none focus:border-[#1B2A4A] bg-[#F8F9FA]"
            />
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-[#C0281C] text-white font-semibold px-4 py-2 rounded-sm text-[13px] hover:bg-[#d63d30] transition-colors shrink-0 cursor-pointer"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              + Agregar
            </button>
          </div>
        </div>

        {/* Modal de nuevo usuario */}
        {showAddModal && (
          <div className="p-6 bg-slate-50 border-b border-[#E2E6EC] animate-fade-in">
            <h3 className="text-[14px] font-bold text-[#1B2A4A] mb-3">Registrar Nuevo Empleado</h3>
            <form onSubmit={handleAddUser} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#6B7280] mb-1">Nombre Completo</label>
                <input
                  type="text"
                  placeholder="Ej: Pérez, Juan Manuel"
                  value={newUser.name}
                  onChange={(e) => setNewUser((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-white border border-[#E2E6EC] rounded-sm px-3 py-2 text-[13px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#6B7280] mb-1">DNI</label>
                <input
                  type="text"
                  placeholder="Ej: 30111222"
                  value={newUser.dni}
                  onChange={(e) => setNewUser((f) => ({ ...f, dni: e.target.value }))}
                  className="w-full bg-white border border-[#E2E6EC] rounded-sm px-3 py-2 text-[13px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#6B7280] mb-1">Rol / Cargo</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser((f) => ({ ...f, role: e.target.value }))}
                  className="w-full bg-white border border-[#E2E6EC] rounded-sm px-3 py-2 text-[13px]"
                >
                  <option value="Docente">Docente</option>
                  <option value="Preceptor">Preceptor</option>
                  <option value="Directivo">Directivo</option>
                  <option value="No Docente">No Docente</option>
                  <option value="Secretaría">Secretaría</option>
                </select>
              </div>
              <div className="sm:col-span-3 flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-[12px] font-mono border border-gray-300 text-gray-700 rounded-sm hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-[12px] font-mono bg-[#1B2A4A] text-white rounded-sm hover:bg-[#243660]"
                >
                  Guardar Empleado
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de personal */}
        <div className="divide-y divide-[#F3F4F6]">
          {filteredUsers.length === 0 ? (
            <div className="p-8 text-center text-gray-500 font-mono text-[13px]">
              No se encontraron registros que coincidan con la búsqueda.
            </div>
          ) : (
            filteredUsers.map((u) => (
              <div key={u.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center text-[#1B2A4A] text-[13px] font-bold shrink-0">
                  {u.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-medium text-[#1B2A4A] truncate">{u.name}</p>
                  <p className="text-[11px] font-mono text-[#9CA3AF]">
                    DNI {u.dni} · <span className="text-[#6B7280]">{u.role}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDeleteUser(u.id)}
                    className="text-[11px] font-mono text-[#C0281C] hover:bg-red-50 border border-transparent hover:border-red-200 px-2.5 py-1 rounded-sm transition-colors cursor-pointer"
                  >
                    Baja
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
