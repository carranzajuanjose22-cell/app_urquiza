import { INotice } from "../types/index.js";

/**
 * Representación del modelo de Avisos / Comunicados Institucionales
 * Listo para ser adaptado a Prisma, Mongoose, TypeORM o SQL puro
 */
export const NoticeModel = {
  notices: [
    {
      id: 1,
      title: "Reunión de Padres — 2° Año",
      body: "Se informa a todos los docentes de segundo año que la reunión de padres se llevará a cabo el día viernes 29 de agosto a las 18:00 hs en el Aula Magna. Se solicita puntualidad y traer el registro de calificaciones actualizado.",
      author: "Prof. María Rodríguez",
      authorRole: "Dirección",
      date: "25 ago 2026",
      category: "comunicado" as const,
      createdAt: new Date("2026-08-25"),
    },
    {
      id: 2,
      title: "Paro Docente — Jueves 28 de Agosto",
      body: "La Asociación Gremial informa el cese de actividades para el día jueves 28 de agosto. Los docentes que adhieran deben notificar a preceptoría antes de las 07:30 hs del mismo día.",
      author: "Lic. Carlos Pérez",
      authorRole: "Preceptoría",
      date: "24 ago 2026",
      category: "urgente" as const,
      createdAt: new Date("2026-08-24"),
    },
    {
      id: 3,
      title: "Entrega de Libretas de Calificaciones",
      body: "Se recuerda que el plazo máximo para la carga de calificaciones en el sistema es el día lunes 1 de septiembre a las 12:00 hs. Pasado ese horario el sistema se bloqueará para docentes.",
      author: "Mgr. Ana Suárez",
      authorRole: "Secretaría Académica",
      date: "22 ago 2026",
      category: "informativo" as const,
      createdAt: new Date("2026-08-22"),
    },
    {
      id: 4,
      title: "Jornada Institucional — 5 de Septiembre",
      body: "Se convoca a todo el personal docente y no docente a la jornada institucional del 5 de septiembre. El eje de trabajo será 'Estrategias de inclusión en el aula'. Asistencia obligatoria. Más detalles próximamente.",
      author: "Prof. María Rodríguez",
      authorRole: "Dirección",
      date: "20 ago 2026",
      category: "comunicado" as const,
      createdAt: new Date("2026-08-20"),
    },
    {
      id: 5,
      title: "Haberes de Agosto disponibles",
      body: "Se informa que los recibos de sueldo correspondientes al mes de agosto 2026 ya se encuentran disponibles en el sistema. Ingresar a la sección 'Mis Recibos' para consultar y descargar.",
      author: "Cont. Laura Méndez",
      authorRole: "Contaduría",
      date: "18 ago 2026",
      category: "informativo" as const,
      createdAt: new Date("2026-08-18"),
    },
  ] as INotice[],
};
