import { Router } from 'express'
import { product } from '../controllers/product'

const router = Router()

router.get('/', product)

export default router
