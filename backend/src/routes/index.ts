import { Router } from "express";
import authRoutes from "./auth.routes.js";
import noticesRoutes from "./notices.routes.js";
import receiptsRoutes from "./receipts.routes.js";
import usersRoutes from "./users.routes.js";

const apiRouter = Router();

apiRouter.use("/auth", authRoutes);
apiRouter.use("/notices", noticesRoutes);
apiRouter.use("/receipts", receiptsRoutes);
apiRouter.use("/users", usersRoutes);

// Health check endpoint
apiRouter.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

export default apiRouter;
