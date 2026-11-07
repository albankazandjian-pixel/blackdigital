import { Router } from 'express'
import { checkSchema } from 'express-validator'
import { validationErrorHandler } from '../controllers/error'
import {
  username,
  password,
  public_user_id,
  token,
  firstName,
  lastName,
  address1,
  city,
  captcha,
  email,
  country,
  phone,
  isCompany,
  company,
  confirmPassword
} from '../helpers/ValidationSchema'
import {
  login,
  forgotPassword,
  validateToken,
  getCaptcha,
  changePassword,
  logout
} from '../controllers/auth'
import { createUser } from '../controllers/user'

const router = Router()

router.post(
  '/login',
  checkSchema(
    {
      username,
      password
    },
    ['body']
  ),
  validationErrorHandler,
  login
)

router.post('/logout', logout)

router.post(
  '/forgotPassword',
  checkSchema({
    username
  }),
  validationErrorHandler,
  forgotPassword
)

router.post(
  '/changePassword',
  checkSchema({
    public_user_id,
    token,
    password,
    confirmPassword
  }),
  validationErrorHandler,
  changePassword
)

router.post(
  '/validateToken',
  checkSchema({
    public_user_id,
    token
  }),
  validationErrorHandler,
  validateToken
)

router.get('/captcha', getCaptcha)

router.post(
  '/user',
  checkSchema({
    firstName,
    lastName,
    address1,
    city,
    country,
    isCompany,
    email,
    password,
    phone,
    captcha,
    company
  }),
  validationErrorHandler,
  createUser
)

export default router
