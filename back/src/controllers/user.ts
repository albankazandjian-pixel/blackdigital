import { Request, Response } from 'express'
import { UniqueConstraintError } from 'sequelize'
import { User } from '../db/models/user'
import notificationService from '../services/notificationService'
import { Order } from '../db/models/order'
import { ApiResponse, UserPublic } from '../types'

const makeid = (length: number) => {
  let result = ''
  const characters = 'abcdef0123456789'
  const charactersLength = characters.length
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return result
}

export const createUser = async (
  { body, logIn }: Request,
  res: Response<ApiResponse<UserPublic>>
) => {
  try {
    const user = await User.create({
      public_user_id: makeid(6),
      password: body.password,
      first_name: body.firstName,
      last_name: body.lastName,
      company: body.company,
      address1: body.address1,
      zip_code: body.zipCode,
      city: body.city,
      country: body.country,
      email: body.email,
      phone: body.phone
    })
    await notificationService.sendUserCreated(user)
    console.log(user)
    logIn(user, function (err) {
      console.log(err)
    })
    const data = user.getPublic as UserPublic
    return res.status(201).send({ success: true, data: data })
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return res.status(400).send({
        success: false,
        errors: [
          {
            param: 'email',
            msg: 'error-already-exists',
            location: 'body',
            value: ''
          }
        ]
      })
    }
    return res.status(400).send('server-error')
  }
}

export const getUser = async (
  { user }: Request,
  res: Response<ApiResponse<{ user: UserPublic; orders: Order[] }>>
) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: (user as User).id },
      attributes: { exclude: ['user_id', 'id', 'client_secret'] }
    })

    const data = { user: (user as User).getPublic as UserPublic, orders }

    res.status(200).json({ success: true, data: data })
  } catch (error) {
    console.log(error)
    if (error instanceof Error) {
      return res.status(400).send(error.message)
    } else {
      return res.status(400).send('Unknown server error')
    }
  }
}
