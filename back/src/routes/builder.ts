import { Router } from 'express'
import { checkSchema } from 'express-validator'
import { search } from '../controllers/builder'
import { validationErrorHandler } from '../controllers/error'
import { name, country } from '../helpers/ValidationSchema'

const router = Router()

router.post(
  '/',
  checkSchema(
    {
      domain: name,
      country
    },
    ['body']
  ),
  validationErrorHandler,
  search
)

export default router
