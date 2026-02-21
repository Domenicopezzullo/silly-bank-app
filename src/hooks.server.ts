import { getUserFromSession } from "$lib/auth";
import { redirect, type Handle } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get("token-auth");
  if (token) {
    const user = await getUserFromSession(token);
    if (user) {
      event.locals.user = user;
    } else {
      event.cookies.delete("token-auth", { path: "/" });
    }
  }

  const isAuthRoute = event.url.pathname.startsWith("/auth");
  const isProtectedRoute = !isAuthRoute;

  if (isProtectedRoute && !event.locals.user) {
    throw redirect(303, "/auth");
  }

  if (isAuthRoute && event.locals.user) {
    throw redirect(303, "/");
  }

  return resolve(event);
};
