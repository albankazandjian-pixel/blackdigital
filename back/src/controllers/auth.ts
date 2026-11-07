import { NextFunction, Request, Response } from 'express'
import { Op } from 'sequelize'
import passport from '../passport'
import { User } from '../db/models/user'
import { Token } from '../db/models/token'
import notificationService from '../services/notificationService'
import svgCaptcha from 'svg-captcha'
import { ApiResponse } from '../types'

const makeid = (length: number) => {
  let result = ''
  const characters = 'abcdef0123456789'
  const charactersLength = characters.length
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return result
}

export const login = async (
  req: Request,
  res: Response<ApiResponse<Record<string, string | null>>>,
  next: NextFunction
) => {
  passport.authenticate(
    'local',
    (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      err: any,
      user?: User | false | null,
      info?: object | string | Array<string | undefined>
    ) => {
      if (err) {
        return next(err)
      }
      if (!user) {
        return res.status(400).send(info as string)
      }
      req.logIn(user, function (err) {
        if (err) {
          return next(err)
        }
        return res.status(200).json({
          success: true,
          data: user.getPublic
        })
      })
    }
  )(req, res, next)
}

export const logout = async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
) => {
  req.logout(function (err) {
    if (err) {
      return next(err)
    }
    res.status(200).json({ success: true })
  })
}

export const forgotPassword = async (
  { body }: Request,
  res: Response<ApiResponse>
) => {
  try {
    // clean old tokens, @TODO move in cronjob
    const HOUR = 1000 * 60 * 60
    const anHourAgo = Date.now() - HOUR

    await Token.destroy({
      where: {
        createdAt: { [Op.lt]: anHourAgo }
      }
    })

    const user = await User.findOne({
      where: { email: body.username },
      include: 'tokens'
    })

    if (user == null) {
      return res.status(400).send({
        success: false,
        errors: [
          {
            param: 'username',
            msg: 'not_found',
            location: 'body',
            value: ''
          }
        ]
      })
    }

    // if valid token doesn't exist, create one
    if (!user.tokens?.length) {
      await Token.create({
        user_id: user.id,
        token: makeid(16)
      })
      await user.reload()
    }

    const notif = await notificationService.sendPasswordReset(user)
    if (notif.success == false) {
      return res.status(400).send({
        success: false,
        errors: [
          {
            param: 'username',
            msg: notif.error,
            location: 'body',
            value: ''
          }
        ]
      })
    }
    return res.status(200).json({ success: true })
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).send(error.message)
    }
    return res.status(400).send('Unknown error')
  }
}

export const changePassword = async (
  { body }: Request,
  res: Response<ApiResponse>
) => {
  const HOUR = 1000 * 60 * 60
  const anHourAgo = Date.now() - HOUR

  try {
    const user = await User.findOne({
      where: { public_user_id: body.public_user_id },
      include: [
        {
          association: 'tokens',
          where: { token: body.token, createdAt: { [Op.gt]: anHourAgo } }
        }
      ]
    })

    if (user == null) {
      return res.status(400).json({
        success: false,
        errors: [
          {
            param: 'token',
            msg: 'error-invalid',
            location: 'body',
            value: ''
          }
        ]
      })
    }

    // change the password
    user.password = body.password

    user.save()

    return res.status(200).json({ success: true })
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).send(error.message)
    }
    return res.status(400).send('Unknown error')
  }
}

export const validateToken = async (
  { body }: Request,
  res: Response<ApiResponse>
) => {
  const HOUR = 1000 * 60 * 60
  const anHourAgo = Date.now() - HOUR

  const user = await User.findOne({
    where: { public_user_id: body.public_user_id },
    include: [
      {
        association: 'tokens',
        where: { token: body.token, createdAt: { [Op.gt]: anHourAgo } }
      }
    ]
  })

  if (user == null) {
    return res.status(400).json({
      success: false,
      errors: [
        {
          param: 'token',
          msg: 'invalid_link',
          location: 'body',
          value: ''
        }
      ]
    })
  }
  return res.status(200).json({ success: true })
}

export const getCaptcha = (
  { session }: Request,
  res: Response<ApiResponse>
) => {
  try {
    const captcha = svgCaptcha.create({ background: '#fff' })
    session.captcha = captcha.text
    res.type('svg')
    res.status(200).send(captcha.data)
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).send(error.message)
    }
    return res.status(400).send('Unknown error')
  }
}
