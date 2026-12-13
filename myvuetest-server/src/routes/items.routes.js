import { Router } from 'express'
import * as controller from '../controllers/items.controller.js'
import { validate } from '../middleware/validate.js'
import {
  itemCreateSchema,
  itemImportSchema,
  itemQuerySchema,
  itemUpdateSchema,
} from '../schemas/items.schema.js'

const router = Router()

// 固定路径要放在 /:id 之前
router.get('/trash', controller.trash)
router.delete('/trash', controller.emptyTrash)
router.get('/random', controller.random)
router.get('/export', controller.exportAll)
router.post('/import', validate(itemImportSchema), controller.importAll)
router.post('/reset', controller.reset)

router.get('/', validate(itemQuerySchema, 'query'), controller.list)
router.post('/', validate(itemCreateSchema), controller.create)
router.delete('/', controller.clear)

router.get('/:id', controller.detail)
router.patch('/:id', validate(itemUpdateSchema), controller.update)
router.post('/:id/restore', controller.restore)
router.delete('/:id/permanent', controller.removePermanently)
router.delete('/:id', controller.remove)

export default router
