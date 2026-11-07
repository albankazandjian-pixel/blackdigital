import { Router, raw } from 'express'
import { submit, webhook } from '../controllers/order'

const router = Router()

router.post('/', submit)

router.post('/webhook', raw({ type: 'application/json' }), webhook)

export default router
