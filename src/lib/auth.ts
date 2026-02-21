import {randomBytes} from "crypto"
import { verify } from "@node-rs/argon2"
import { db } from "./db/db"
import { sessions, users, type User } from "./db/schema"
import { eq } from "drizzle-orm"

export function generateRandomToken(): string {
  return randomBytes(32).toString("hex")
}

export async function getUserFromSession(
  sessionToken: string
): Promise<User | null> {
  const result = await db
    .select()
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(eq(sessions.token, sessionToken))
    .limit(1).execute();
  return result[0]?.users_table ?? null;
}

export async function verifyPassword(hashed: string, pass: string): Promise<boolean> {
  return verify(hashed, pass)
}
