import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const dbConnectionChecks = pgTable("db_connection_checks", {
  id: text("id").primaryKey(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

const schema = {
  dbConnectionChecks,
};

export default schema;
