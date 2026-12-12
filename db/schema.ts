import { boolean, integer, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const tasksTable = pgTable("tasks", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  done: boolean().default(false).notNull(),
});

export const postsTable = pgTable("posts", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
});

export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
});

export const projectsTable = pgTable("projects", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  link: text(),
});

export const cvEntriesTable = pgTable("cv_entries", {
  id: uuid().defaultRandom().primaryKey(),
  section: text().notNull(),
  date: text().notNull().default(""),
  title: text().notNull(),
  details: text().notNull().default(""),
  position: integer().notNull().default(0),
});
