import { Request, Response, NextFunction, Router } from 'express'
import { checkSchema } from 'express-validator'
import { send, sendSupport } from '../controllers/contact'
import { validationErrorHandler } from '../controllers/error'
import {
  name,
  company,
  email,
  message,
  phone,
  terms,
  topic
} from '../helpers/ValidationSchema'

const router = Router()

router.post(
  '/',
  checkSchema(
    {
      name,
      company,
      email,
      message,
      phone,
      terms
    },
    ['body']
  ),
  validationErrorHandler,
  send
)

router.post(
  '/support',
  isLoggedIn,
  checkSchema(
    {
      topic,
      message
    },
    ['body']
  ),
  validationErrorHandler,
  sendSupport
)

async function isLoggedIn(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) return next()

  res.status(400).json({ error: 'form@user_not_logged_in' })
}

export default router
