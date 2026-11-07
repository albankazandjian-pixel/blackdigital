import { Router } from 'express'
import { checkSchema } from 'express-validator'
import { run, fetchWebsites, fetchWebsite } from '../controllers/diagnose'
import { validationErrorHandler } from '../controllers/error'
import { url, captcha } from '../helpers/ValidationSchema'

const router = Router()

router.post(
  '/',
  checkSchema(
    {
      url,
      captcha
    },
    ['body']
  ),
  validationErrorHandler,
  run
)

router.get('/', fetchWebsites)

router.get('/:hostname', fetchWebsite)

export default router
