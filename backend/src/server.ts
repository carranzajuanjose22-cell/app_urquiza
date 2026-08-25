import express from "express";
import cors from "cors";
import path from "path";
import { config } from "./config/index.js";
import apiRouter from "./routes/index.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.middleware.js";

const app = express();

// Middlewares globales
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir estáticos de subidas (recibos PDF, etc.)
app.use("/uploads", express.static(path.resolve(config.uploadDir)));

// Montar rutas de la API bajo el prefijo /api
app.use("/api", apiRouter);

// Manejadores de error
app.use(notFoundHandler);
app.use(errorHandler);

// Iniciar servidor
if (process.env.NODE_ENV !== "test") {
  app.listen(config.port, () => {
    console.log(`🚀 Servidor backend escuchando en http://localhost:${config.port}`);
    console.log(`📡 Endpoints disponibles en http://localhost:${config.port}/api`);
    console.log(`⚙️  Modo: ${config.nodeEnv}`);
  });
}

export default app;
