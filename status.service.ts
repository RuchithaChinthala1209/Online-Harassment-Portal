import { db } from "../db/index";
import { complaints } from "../models/complaint.model";
import { eq } from "drizzle-orm";

export async function getStatus(id: string) {
  try {
    const data = await db
      .select({ status: complaints.status })
      .from(complaints)
      .where(eq(complaints.id, id))
      .limit(1);

    if (!data.length) return null;

    return data[0];
  } catch (error) {
    console.error("Get status service error:", error);
    throw error;
  }
}
