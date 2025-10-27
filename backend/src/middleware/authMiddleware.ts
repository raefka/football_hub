import { getCookie, setCookie } from "hono/cookie";
import { verify } from "hono/jwt";
import { cookieOpts, generateToken } from "../helpers.js";
import type { MiddlewareHandler } from 'hono';


export const authMiddleware : MiddlewareHandler = async (c, next) => {
  const refreshToken = getCookie(c, 'refreshToken');
  console.log("Auth Middleware: Refresh Token =", refreshToken);

  if (!refreshToken) {
    return c.redirect('/login');
  }

  try {
    const payload = await verify(refreshToken, process.env.REFRESH_SECRET!);

    if (payload.type !== 'refresh') {
      return c.redirect('/login');
    }

    const userId = typeof payload.sub === 'string' ? payload.sub : String(payload.sub);
    const newAccessToken = await generateToken(userId);

    setCookie(c, 'authToken', newAccessToken, cookieOpts);

    await next();
  } catch (err) {
    return c.redirect('/login');
  }
};
