import { Router } from 'express'
import { template } from '../controllers/template'

const router = Router()

router.get('/', template)

export default router
