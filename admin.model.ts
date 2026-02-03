import {
  mysqlTable,
  varchar,
  datetime
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const admins = mysqlTable("admins", {
  username: varchar("username", { length: 50 })
    .primaryKey()
    .notNull(),

  password: varchar("password", { length: 255 })
    .notNull(),

  created_at: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});
