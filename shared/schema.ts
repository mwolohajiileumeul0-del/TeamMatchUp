import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const teamRecruitments = pgTable("team_recruitments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  school: text("school").notNull(),
  major: text("major").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  projectName: text("project_name").notNull(),
  positions: text("positions").array().notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTeamRecruitmentSchema = createInsertSchema(teamRecruitments).omit({
  id: true,
  createdAt: true,
});

export type InsertTeamRecruitment = z.infer<typeof insertTeamRecruitmentSchema>;
export type TeamRecruitment = typeof teamRecruitments.$inferSelect;

export const teamApplications = pgTable("team_applications", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  school: text("school").notNull(),
  major: text("major").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  contestName: text("contest_name").notNull(),
  fields: text("fields").array().notNull(),
  introduction: text("introduction").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTeamApplicationSchema = createInsertSchema(teamApplications).omit({
  id: true,
  createdAt: true,
});

export type InsertTeamApplication = z.infer<typeof insertTeamApplicationSchema>;
export type TeamApplication = typeof teamApplications.$inferSelect;
