import { type Actions, type ServerLoad } from "@sveltejs/kit";
import { db } from "$lib/db/db";
import { sql } from "drizzle-orm";
import { users, transactions } from "$lib/db/schema";
import { eq } from "drizzle-orm";

export const load: ServerLoad = async ({ locals }) => {
  const user = locals.user;
  return { user };
};

export const actions: Actions = {
  sendMoney: async ({ request, locals }) => {
    const data = await request.formData();
    const amount = Number(data.get("amount"));
    const username = String(data.get("username"));
    await db.transaction(async (tx) => {
      const sender = await tx.query.users.findFirst({
        where: eq(users.username, locals.user.username),
      });
      if (!sender || sender.balance < amount) {
        return { success: false, message: "Unsufficient funds" };
      }
      const recipient = await tx.query.users.findFirst({
        where: eq(users.username, username),
      });

      if (!recipient) {
        return { success: false, message: "Recipient not found" };
      }
      if (recipient.id == sender.id) {
        return { success: false, message: "You cannot send money to yourself" };
      }
      await tx
        .update(users)
        .set({ balance: sql`${users.balance} + ${amount}` })
        .where(eq(users.username, username));
      await tx
        .update(users)
        .set({ balance: sql`${users.balance} - ${amount}` })
        .where(eq(users.username, locals.user.username));
      await tx
        .insert(transactions)
        .values({ amount, from: locals.user.username, to: username });
    });
  },
};
