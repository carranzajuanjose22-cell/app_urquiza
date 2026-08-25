import { Notice, Receipt, AdminUser, User } from "../types";

export const NOTICES: Notice[] = [
  {
    id: 1,
    title: "Reunión de Padres — 2° Año",
    body: "Se informa a todos los docentes de segundo año que la reunión de padres se llevará a cabo el día viernes 29 de agosto a las 18:00 hs en el Aula Magna. Se solicita puntualidad y traer el registro de calificaciones actualizado.",
    author: "Prof. María Rodríguez",
    authorRole: "Dirección",
    date: "25 ago 2026",
    category: "comunicado",
  },
  {
    id: 2,
    title: "Paro Docente — Jueves 28 de Agosto",
    body: "La Asociación Gremial informa el cese de actividades para el día jueves 28 de agosto. Los docentes que adhieran deben notificar a preceptoría antes de las 07:30 hs del mismo día.",
    author: "Lic. Carlos Pérez",
    authorRole: "Preceptoría",
    date: "24 ago 2026",
    category: "urgente",
  },
  {
    id: 3,
    title: "Entrega de Libretas de Calificaciones",
    body: "Se recuerda que el plazo máximo para la carga de calificaciones en el sistema es el día lunes 1 de septiembre a las 12:00 hs. Pasado ese horario el sistema se bloqueará para docentes.",
    author: "Mgr. Ana Suárez",
    authorRole: "Secretaría Académica",
    date: "22 ago 2026",
    category: "informativo",
  },
  {
    id: 4,
    title: "Jornada Institucional — 5 de Septiembre",
    body: "Se convoca a todo el personal docente y no docente a la jornada institucional del 5 de septiembre. El eje de trabajo será 'Estrategias de inclusión en el aula'. Asistencia obligatoria. Más detalles próximamente.",
    author: "Prof. María Rodríguez",
    authorRole: "Dirección",
    date: "20 ago 2026",
    category: "comunicado",
  },
  {
    id: 5,
    title: "Haberes de Agosto disponibles",
    body: "Se informa que los recibos de sueldo correspondientes al mes de agosto 2026 ya se encuentran disponibles en el sistema. Ingresar a la sección 'Mis Recibos' para consultar y descargar.",
    author: "Cont. Laura Méndez",
    authorRole: "Contaduría",
    date: "18 ago 2026",
    category: "informativo",
  },
];

export const RECEIPTS: Receipt[] = [
  { id: 1, month: "Agosto", year: 2026, gross: "$458.320", net: "$387.140", status: "disponible" },
  { id: 2, month: "Julio", year: 2026, gross: "$441.800", net: "$373.490", status: "disponible" },
  { id: 3, month: "Junio", year: 2026, gross: "$441.800", net: "$373.490", status: "disponible" },
  { id: 4, month: "Mayo", year: 2026, gross: "$410.600", net: "$347.950", status: "disponible" },
  { id: 5, month: "Abril", year: 2026, gross: "$410.600", net: "$347.950", status: "disponible" },
  { id: 6, month: "Marzo", year: 2026, gross: "$388.200", net: "$328.700", status: "disponible" },
  { id: 7, month: "Febrero", year: 2026, gross: "$388.200", net: "$328.700", status: "disponible" },
  { id: 8, month: "Enero", year: 2026, gross: "$354.100", net: "$300.000", status: "disponible" },
  { id: 9, month: "Diciembre", year: 2025, gross: "$354.100", net: "$300.000", status: "disponible" },
];

export const ADMIN_USERS: AdminUser[] = [
  { id: 1, name: "García, Juan Pablo", dni: "28.445.112", role: "Docente" },
  { id: 2, name: "Martínez, Silvia Beatriz", dni: "22.113.447", role: "Docente" },
  { id: 3, name: "López, Roberto Héctor", dni: "30.882.003", role: "Preceptor" },
  { id: 4, name: "Fernández, Claudia Inés", dni: "25.667.891", role: "Docente" },
  { id: 5, name: "Díaz, Marcelo Ariel", dni: "33.120.445", role: "Docente" },
  { id: 6, name: "Torres, Graciela Noemí", dni: "19.004.778", role: "No Docente" },
];

export const DEMO_USERS: Record<string, User> = {
  teacher: { name: "García, Juan Pablo", role: "teacher", dni: "28445112", avatar: "G" },
  admin: { name: "Méndez, Laura B.", role: "admin", dni: "admin", avatar: "M" },
};
