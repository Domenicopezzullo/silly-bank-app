import { sqliteTable, int, text } from "drizzle-orm/sqlite-core";

export interface User {
  id: number;
  username: string;
  balance: number | null;
  hashed: string;
}

export const users = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),
  username: text().notNull(),
  balance: int().default(1000),
  hashed: text().notNull(),
});

export const sessions = sqliteTable("sessions_table", {
  token: text().notNull(),
  id: int().notNull().primaryKey({ autoIncrement: true }),
  userId: int().references(() => users.id),
});

export const transactions = sqliteTable("transactions_table", {
  id: int().primaryKey({ autoIncrement: true }),
  to: text().notNull(),
  from: text().notNull(),
  amount: int().notNull(),
});
