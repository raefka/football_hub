import {sign} from 'hono/jwt';
import type { CookieOptions } from 'hono/utils/cookie';

const ACCESS_TOKEN_TTL_SECONDS = 60 * 60;
const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export const generateToken = async (userId :string) =>{
    const secret = process.env.JWT_SECRET;
    const now = Math.floor(Date.now() / 1000);

    const payload = {
        sub: userId,
        iat:now,
        type: 'access',
        exp:now + ACCESS_TOKEN_TTL_SECONDS
    }

    const token = await sign(payload,secret!);

    return token;
}

export const generateRefreshToken = async (userId :string) =>{
    const refresh = process.env.REFRESH_SECRET;
    const now = Math.floor(Date.now() / 1000);

    const payload = {
        sub: userId,
        type: 'refresh',
        iat:now,
        exp:now + REFRESH_TOKEN_TTL_SECONDS
    }

    const refreshToken = await sign(payload,refresh!);

    return refreshToken ;
}

export const cookieOpts = {
    httpOnly:true,
    secure:false,
    sameSite:'lax',
    path:'/',
    maxAge : ACCESS_TOKEN_TTL_SECONDS
} as CookieOptions;

export const refreshTokenCookieOpts = {
  httpOnly: true,
  secure: false,
  sameSite: 'lax',
  path: '/',
  maxAge: REFRESH_TOKEN_TTL_SECONDS
} as CookieOptions;