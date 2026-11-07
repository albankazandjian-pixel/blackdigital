import { Request, Response, NextFunction } from 'express'
import { ValidationError, validationResult } from 'express-validator'

export const validationErrorHandler = (
  req: Request,
  res: Response<{ success: boolean; errors: ValidationError[] }>,
  next: NextFunction
) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() })
  }
  next()
}
