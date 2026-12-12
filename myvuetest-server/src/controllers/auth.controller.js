import { setAuthCookie, clearAuthCookie, signToken } from '../lib/jwt.js'
import * as authService from '../services/auth.service.js'

export async function register(req, res) {
  const { user, theme } = await authService.register(req.validated.body)
  setAuthCookie(res, signToken(user.id))
  res.status(201).json({ user, theme })
}

export async function login(req, res) {
  const { user, theme } = await authService.login(req.validated.body)
  setAuthCookie(res, signToken(user.id))
  res.json({ user, theme })
}

export async function logout(req, res) {
  clearAuthCookie(res)
  res.status(204).end()
}

export async function me(req, res) {
  const data = await authService.getProfile(req.userId)
  res.json(data)
}

export async function updatePreferences(req, res) {
  const { theme } = req.validated.body
  const data = await authService.updatePreferences(req.userId, theme)
  res.json(data)
}
