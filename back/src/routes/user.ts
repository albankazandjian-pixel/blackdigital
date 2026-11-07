import { NextFunction, Request, Response, Router } from 'express'
import { getUser } from '../controllers/user'

const router = Router()

router.get('/self', isLoggedIn, getUser)

async function isLoggedIn(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) return next()

  res.status(400).json({ error: 'form@user_not_logged_in' })
}

export default router
