import { integer, jsonb, numeric, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const symptoms = pgTable("symptoms", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 10 }).notNull().unique(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const damages = pgTable("damages", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 10 }).notNull().unique(),
  name: text("name").notNull(),
  solution: text("solution").notNull(),
  costMin: integer("cost_min").notNull(),
  costMax: integer("cost_max").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const symptomDamage = pgTable("symptom_damage", {
  id: serial("id").primaryKey(),
  symptomCode: varchar("symptom_code", { length: 10 }).notNull(),
  damageCode: varchar("damage_code", { length: 10 }).notNull(),
  cfValue: numeric("cf_value", { precision: 3, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  selectedSymptomCodes: jsonb("selected_symptom_codes").notNull(),
  resultDamageCode: varchar("result_damage_code", { length: 10 }),
  resultCf: numeric("result_cf", { precision: 4, scale: 3 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
