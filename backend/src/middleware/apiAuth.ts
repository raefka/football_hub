import type { Context } from "hono";
import { getCookie } from "hono/cookie";
import { verify } from "hono/jwt";

export async function getAuthUserId(c: Context): Promise<number | null> {
  const authToken = getCookie(c, "authToken");

  if (authToken) {
    try {
      const payload = await verify(authToken, process.env.JWT_SECRET!);
      if (payload.type === "access") {
        const id = Number(payload.sub);
        return Number.isInteger(id) && id > 0 ? id : null;
      }
    } catch {
      // Fall through and try the refresh token.
    }
  }

  const refreshToken = getCookie(c, "refreshToken");

  if (refreshToken) {
    try {
      const payload = await verify(refreshToken, process.env.REFRESH_SECRET!);
      if (payload.type === "refresh") {
        const id = Number(payload.sub);
        return Number.isInteger(id) && id > 0 ? id : null;
      }
    } catch {
      return null;
    }
  }

  return null;
}
