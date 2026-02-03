import { mysqlTable, varchar, text, boolean, datetime } from "drizzle-orm/mysql-core";

export const complaints = mysqlTable("complaints", {
  id: varchar("id", { length: 50 }).primaryKey(),
  description: text("description"),
  category: varchar("category", { length: 50 }),
  incident_location: varchar("incident_location", { length: 100 }),
  incident_date: varchar("incident_date", { length: 20 }),
  is_anonymous: boolean("is_anonymous").default(false),
  user_details: text("user_details"), // NO default
  status: varchar("status", { length: 20 }).default("PENDING"),
  created_at: datetime("created_at"),
  updated_at: datetime("updated_at"),
});
