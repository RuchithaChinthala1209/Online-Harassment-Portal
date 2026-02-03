import { db } from "../db";
import { admins } from "../models/admin.model";
import { eq } from "drizzle-orm";

export async function loginAdmin(username: string, password: string): Promise<boolean> {
  const data = await db.select().from(admins).where(eq(admins.username, username));
  if (!data.length) return false;
  return data[0].password === password; // plain password match
}
