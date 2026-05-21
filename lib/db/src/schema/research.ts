import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const researchTable = pgTable("research", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull().default("research"),
  abstract: text("abstract").notNull(),
  authors: text("authors"),
  fileUrl: text("file_url"),
  coverUrl: text("cover_url"),
  country: text("country"),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertResearchSchema = createInsertSchema(researchTable).omit({ id: true, publishedAt: true });
export type InsertResearch = z.infer<typeof insertResearchSchema>;
export type ResearchItem = typeof researchTable.$inferSelect;
