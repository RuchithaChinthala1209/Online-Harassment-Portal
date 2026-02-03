import { db } from "../db";
import { complaints } from "../models/complaint.model";
import { eq, desc } from "drizzle-orm";

export interface ComplaintInput {
  id?: string;
  description: string;
  category: string;
  incident_location: string;
  incident_date: string;
  is_anonymous?: boolean;
  user_details?: string;
  status?: "PENDING" | "IN_PROGRESS" | "RESOLVED";
}

// Create a complaint
export const createComplaint = async (data: ComplaintInput) => {
  if (!data.id) data.id = crypto.randomUUID();
  await db.insert(complaints).values(data as any);
  return data.id;
};

// Get all complaints, newest first
export const getAllComplaints = async () => {
  return await db
    .select()
    .from(complaints)
    .orderBy(desc(complaints.created_at)); // use desc() helper
};

// Get complaint by ID
export const getComplaintById = async (id: string) => {
  const result = await db
    .select()
    .from(complaints)
    .where(eq(complaints.id, id));
  return result[0] || null;
};
