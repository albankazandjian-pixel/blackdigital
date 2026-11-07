import { Request, Response } from 'express'
import { getTemplatesByCategories } from '../services/templateService'
import { ApiResponse } from '../types'

export const template = async (
  _req: Request,
  res: Response<ApiResponse<Record<string, string[]>>>
) => {
  return res.json({
    success: true,
    data: getTemplatesByCategories()
  })
}
