import { Router } from "express";
import { checkStatus } from "../controllers/status.controller";

const router = Router();

// GET /api/status/:id
router.get("/:id", checkStatus);

export default router;
