import { Router } from 'express'
import * as controller from '../controllers/stats.controller.js'

const router = Router()

router.get('/summary', controller.summary)

export default router
