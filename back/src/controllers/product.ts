import { Request, Response } from 'express'
import { getAll } from '../services/productService'
import { ApiResponse, OrderPlan } from '../types'

export const product = async (
  _req: Request,
  res: Response<ApiResponse<OrderPlan[]>>
) => {
  return res.json({
    success: true,
    data: getAll()
  })
}
