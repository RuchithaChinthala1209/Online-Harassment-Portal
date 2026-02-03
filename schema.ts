import {
  mysqlTable,
  varchar,
  text,
  datetime,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const complaints = mysqlTable("complaints", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`(UUID())`),

  description: text("description").notNull(),

  category: varchar("category", { length: 50 }).notNull(),

  incident_location: varchar("incident_location", { length: 100 }).notNull(),

  incident_date: datetime("incident_date").notNull(),

  created_at: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});
