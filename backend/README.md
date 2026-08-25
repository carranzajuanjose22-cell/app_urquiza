# Backend API — Instituto Mixto Secundario Justo José de Urquiza

Servidor backend RESTful desarrollado con **Node.js**, **Express** y **TypeScript**.

---

## 📁 Estructura del Backend

```
backend/
├── src/
│   ├── config/              # Variables de entorno y configuración centralizada
│   ├── controllers/         # Controladores de peticiones HTTP
│   │   ├── auth.controller.ts
│   │   ├── notices.controller.ts
│   │   ├── receipts.controller.ts
│   │   └── users.controller.ts
│   ├── middlewares/         # Middlewares (Auth JWT, manejo de errores, Multer)
│   │   ├── auth.middleware.ts
│   │   ├── errorHandler.middleware.ts
│   │   └── upload.middleware.ts
│   ├── models/              # Modelos y esquemas de datos
│   │   ├── notice.model.ts
│   │   ├── receipt.model.ts
│   │   └── user.model.ts
│   ├── routes/              # Definición de rutas API
│   │   ├── auth.routes.ts
│   │   ├── notices.routes.ts
│   │   ├── receipts.routes.ts
│   │   ├── users.routes.ts
│   │   └── index.ts
│   ├── services/            # Capa de lógica de negocio
│   │   ├── auth.service.ts
│   │   ├── notices.service.ts
│   │   ├── receipts.service.ts
│   │   └── users.service.ts
│   ├── types/               # Definiciones e interfaces TypeScript
│   │   └── index.ts
│   ├── utils/               # Helpers y respuestas estándar
│   │   └── response.util.ts
│   └── server.ts            # Entrypoint del servidor Express
├── .env.example             # Plantilla de variables de entorno
├── package.json             # Dependencias y scripts
└── tsconfig.json            # Configuración de TypeScript
```

---

## 🚀 Cómo iniciar el Backend (cuando decidan comenzar el desarrollo)

1. Entrar a la carpeta `backend/`:
   ```bash
   cd backend
   ```

2. Instalar dependencias:
   ```bash
   pnpm install
   ```
   *(o `npm install`)*

3. Copiar archivo `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```

4. Ejecutar en modo desarrollo con recarga automática:
   ```bash
   pnpm dev
   ```

El servidor iniciará en: `http://localhost:5000`

---

## 📡 Endpoints Principales

### Autenticación (`/api/auth`)
- `POST /api/auth/login`: Iniciar sesión (DNI y contraseña).
- `GET /api/auth/me`: Obtener datos del usuario autenticado (requiere Header `Authorization: Bearer <token>`).

### Avisos Institucionales (`/api/notices`)
- `GET /api/notices`: Obtener lista de todos los avisos.
- `GET /api/notices/:id`: Obtener detalle de un aviso.
- `POST /api/notices`: Publicar un nuevo aviso *(Admin)*.
- `DELETE /api/notices/:id`: Eliminar un aviso *(Admin)*.

### Recibos de Sueldo (`/api/receipts`)
- `GET /api/receipts`: Listar todos los recibos *(Admin)*.
- `GET /api/receipts/my-receipts`: Listar recibos del docente conectado *(Docente)*.
- `POST /api/receipts/upload`: Cargar recibo individual en PDF *(Admin)*.
- `POST /api/receipts/bulk-upload`: Carga masiva en archivo ZIP *(Admin)*.

### Gestión de Personal (`/api/users`)
- `GET /api/users`: Listar todo el personal *(Admin)*.
- `GET /api/users/:id`: Obtener empleado por ID *(Admin)*.
- `POST /api/users`: Registrar nuevo empleado *(Admin)*.
- `PUT /api/users/:id`: Actualizar datos de un empleado *(Admin)*.
- `DELETE /api/users/:id`: Dar de baja a un empleado *(Admin)*.
