# Frontend — Instituto Mixto Secundario Justo José de Urquiza

Aplicación web desarrollada con **React 19**, **TypeScript**, **Vite** y **Tailwind CSS v4**.

---

## 📁 Estructura del Frontend

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── common/          # ShieldLogo, CategoryBadge, etc.
│   │   └── layout/          # MobileShell (nav superior e inferior)
│   ├── data/                # Datos mockeados iniciales
│   │   └── mockData.ts
│   ├── imports/             # Recursos estáticos (escudo del colegio, etc.)
│   ├── pages/               # Páginas y vistas principales
│   │   ├── Admin/           # Panel administrativo (dashboard, avisos, recibos, personal)
│   │   ├── Bulletin/        # Muro de avisos institucionales para docentes
│   │   ├── Login/           # Pantalla de acceso al sistema
│   │   └── Receipts/        # Consulta y descarga de recibos de sueldo
│   ├── types/               # Tipos e interfaces de TypeScript
│   │   └── index.ts
│   ├── App.tsx              # Orquestador y enrutador principal
│   ├── index.css            # Estilos globales y Tailwind CSS v4
│   ├── main.tsx             # Entrypoint React
│   └── vite-env.d.ts
├── index.html               # Shell HTML
├── package.json             # Dependencias y scripts
├── tsconfig.json            # Configuración de TypeScript
├── vite.config.ts           # Configuración de Vite
└── README.md
```

---

## 🚀 Cómo ejecutar el Frontend

1. Entrar a la carpeta `frontend/`:
   ```bash
   cd frontend
   ```

2. Instalar dependencias:
   ```bash
   pnpm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   pnpm dev
   ```

4. Generar compilación para producción:
   ```bash
   pnpm build
   ```
