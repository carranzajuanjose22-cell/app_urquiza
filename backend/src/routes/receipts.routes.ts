import { Router } from "express";
import { ReceiptsController } from "../controllers/receipts.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";
import { uploadReceipt } from "../middlewares/upload.middleware.js";

const router = Router();

// GET /api/receipts - Listar todos los recibos (admin)
router.get("/", authenticate, requireRole(["admin"]), ReceiptsController.getAll);

// GET /api/receipts/my-receipts - Listar recibos del docente autenticado
router.get("/my-receipts", authenticate, ReceiptsController.getMyReceipts);

// POST /api/receipts/upload - Cargar recibo individual (PDF)
router.post(
  "/upload",
  authenticate,
  requireRole(["admin"]),
  uploadReceipt.single("receiptPdf"),
  ReceiptsController.upload
);

// POST /api/receipts/bulk-upload - Carga masiva (.ZIP)
router.post(
  "/bulk-upload",
  authenticate,
  requireRole(["admin"]),
  uploadReceipt.single("receiptsZip"),
  ReceiptsController.bulkUpload
);

export default router;
