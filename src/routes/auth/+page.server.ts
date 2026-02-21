import { redirect, type Actions } from "@sveltejs/kit";
import { generateRandomToken, verifyPassword } from "$lib/auth";
import { db } from "$lib/db/db";
import { sessions, users } from "$lib/db/schema";
import { eq } from "drizzle-orm";
import { hash } from "@node-rs/argon2";

export const actions: Actions = {
  login: async ({ cookies, request }) => {
    console.log("Triggered login");
    const data = await request.formData();
    const username = data.get("username") as string;
    const password = data.get("password") as string;
    if (!username || !password) {
      return {
        success: false,
        message: "Username and password are required",
      };
    }
    const db_user = (
      await db.select().from(users).where(eq(users.username, username)).limit(1)
    )[0];
    if (!db_user) {
      return {
        success: false,
        message: "User not found",
      };
    }
    try {
      if (!(await verifyPassword(db_user.hashed, password))) {
        return {
          success: false,
          message: "Invalid credentials",
        };
      }
      const token = generateRandomToken();
      await db
        .insert(sessions)
        .values({ token, userId: db_user.id })
        .execute();
      cookies.set("token-auth", token, {
        path: "/",
      });
    } catch (error) {
      console.error("Error during login", error);
      return {
        success: false,
        message: "An error occurred during login. Please try again later.",
      };
    }
    throw redirect(303, "/");
  },
  register: async ({ request }) => {
    console.log("Triggered register");
    try {
      const data = await request.formData();
      const username = data.get("username") as string;
      const password = data.get("password") as string;
      if (!username || !password) {
        return {
          success: false,
          message: "Username and password are required",
        };
      }
      const existingUser = (
        await db
          .select()
          .from(users)
          .where(eq(users.username, username))
          .limit(1)
      )[0];
      if (existingUser) {
        return {
          success: false,
          message: "User already exists",
        };
      }
      const hashedPassword = await hash(password);
      await db.insert(users).values({ hashed: hashedPassword, username });
      return {
        success: true,
        message: "User registered successfully",
      };
    } catch (error) {
      console.error("Error during registration", error);
      return {
        success: false,
        message:
          "An error occurred during registration. Please try again later.",
      };
    }
  },
};
