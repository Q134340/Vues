import { env } from '../config/env.js'
import jwt from 'jsonwebtoken'

export const COOKIE_NAME = 'ms_token'
const MAX_AGE = 7 * 24 * 60 * 60 * 1000

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.NODE_ENV === 'production',
  path: '/',
}

export function signToken(userId) {
  return jwt.sign({ sub: String(userId) }, env.JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET)
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: MAX_AGE })
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions)
}
