import { Router } from 'express'
import * as controller from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { loginSchema, registerSchema, themeSchema } from '../schemas/auth.schema.js'

const router = Router()

router.post('/register', validate(registerSchema), controller.register)
router.post('/login', validate(loginSchema), controller.login)
router.post('/logout', controller.logout)
router.get('/me', requireAuth, controller.me)
router.patch('/preferences', requireAuth, validate(themeSchema), controller.updatePreferences)

export default router
