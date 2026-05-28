import { pgTable, text, serial, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { playersTable } from "./players";

export const matchesTable = pgTable("matches", {
  id: serial("id").primaryKey(),
  game: text("game").notNull(),
  status: text("status").notNull().default("pending"),
  player1Id: integer("player1_id").notNull().references(() => playersTable.id),
  player2Id: integer("player2_id").notNull().references(() => playersTable.id),
  betAmount: real("bet_amount").notNull().default(0),
  winnerId: integer("winner_id").references(() => playersTable.id),
  durationSeconds: integer("duration_seconds"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertMatchSchema = createInsertSchema(matchesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type Match = typeof matchesTable.$inferSelect;
