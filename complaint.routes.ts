import { Router } from "express";
import { addComplaint, fetchComplaints, fetchComplaintById } from "../controllers/complaint.controller";

const router = Router();
router.post("/", addComplaint);
router.get("/", fetchComplaints);
router.get("/:id", fetchComplaintById);

export default router;
