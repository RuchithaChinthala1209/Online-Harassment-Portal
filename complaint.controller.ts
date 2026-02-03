import { Request, Response } from "express";
import { createComplaint, getAllComplaints, getComplaintById, ComplaintInput } from "../services/complaint.service";

export const addComplaint = async (req: Request, res: Response) => {
  try {
    const { description, category, incident_location, incident_date, is_anonymous, user_details } = req.body;

    const complaintData: ComplaintInput = {
      description,
      category,
      incident_location,
      incident_date,
      is_anonymous,
      user_details,
    };

    const id = await createComplaint(complaintData);

    res.json({ success: true, id });
  } catch (err: any) {
    console.error("Add complaint error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const fetchComplaints = async (_req: Request, res: Response) => {
  try {
    const allComplaints = await getAllComplaints();
    res.json({ success: true, complaints: allComplaints });
  } catch (err) {
    console.error("Fetch complaints error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch complaints" });
  }
};

export const fetchComplaintById = async (req: Request, res: Response) => {
  try {
    const complaint = await getComplaintById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: "Complaint not found" });
    }
    res.json({ success: true, complaint });
  } catch (err) {
    console.error("Fetch complaint by ID error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch complaint" });
  }
};
