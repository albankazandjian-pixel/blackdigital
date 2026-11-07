import { Request, Response } from 'express'
import notificationService from '../services/notificationService'
import { User } from '../db/models/user'
import { ApiResponse } from '../types'

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  return String(error)
}

export const send = async (
  { body }: Request,
  res: Response<ApiResponse<{ messageId: string }>>
) => {
  try {
    const messageId = await notificationService.sendInternal(
      'New Enquiry',
      body
    )
    res.status(200).json({ success: true, data: { messageId } })
  } catch (error) {
    res.status(400).send(getErrorMessage(error))
  }
}

export const sendSupport = async (
  { body, user }: Request,
  res: Response<ApiResponse>
) => {
  try {
    await notificationService.sendInternal(
      'New Support',
      Object.assign(body, (user as User).dataValues)
    )
    res.status(200).json({ success: true })
  } catch (error) {
    res.status(400).send(getErrorMessage(error))
  }
}
