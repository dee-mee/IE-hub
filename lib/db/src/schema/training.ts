import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const trainingTable = pgTable("training", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  level: text("level").notNull().default("Beginner"),
  duration: text("duration").notNull(),
  language: text("language").notNull().default("English"),
  imageUrl: text("image_url"),
  enrollmentOpen: boolean("enrollment_open").notNull().default(true),
  topics: text("topics").array().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const modulesTable = pgTable("modules", {
  id: serial("id").primaryKey(),
  trainingId: serial("training_id").references(() => trainingTable.id),
  title: text("title").notNull(),
  description: text("description"),
  order: serial("order").notNull(),
});

export const lessonsTable = pgTable("lessons", {
  id: serial("id").primaryKey(),
  moduleId: serial("module_id").references(() => modulesTable.id),
  title: text("title").notNull(),
  content: text("content"), // Markdown or HTML
  videoUrl: text("video_url"),
  order: serial("order").notNull(),
});

export const enrollmentsTable = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  trainingId: serial("training_id").references(() => trainingTable.id),
  userId: text("user_id").notNull(), // Assuming we might use a string ID for users later
  status: text("status").notNull().default("active"), // active, completed
  enrolledAt: timestamp("enrolled_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertTrainingSchema = createInsertSchema(trainingTable).omit({ id: true, createdAt: true });
export const insertModuleSchema = createInsertSchema(modulesTable).omit({ id: true });
export const insertLessonSchema = createInsertSchema(lessonsTable).omit({ id: true });
export const insertEnrollmentSchema = createInsertSchema(enrollmentsTable).omit({ id: true, enrolledAt: true });

export type InsertTraining = z.infer<typeof insertTrainingSchema>;
export type TrainingProgram = typeof trainingTable.$inferSelect;
export type Module = typeof modulesTable.$inferSelect;
export type Lesson = typeof lessonsTable.$inferSelect;
export type Enrollment = typeof enrollmentsTable.$inferSelect;
