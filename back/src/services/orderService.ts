import { getAll } from '../services/productService'
import {
  getDomainInfo,
  getHostnameFromInput
} from '../services/registrarService'
import { Discount } from '../db/models/discount'

export const calculateOrderAmount = async (
  plan: string,
  domain?: string,
  discountCode?: string
) => {
  const TAX = 0.2
  let amount = 0
  let discountId: number | null = null
  if (domain) {
    const hostname = getHostnameFromInput(domain)
    if (hostname) {
      const requestInfo = await getDomainInfo(hostname)
      if (requestInfo?.status == 'available' && requestInfo.price > 0) {
        amount += requestInfo.price
      }
    }
  }
  const planObj = getAll().find((p) => p.name.toLowerCase() === plan)

  if (!planObj) {
    return { amount: null, discountId: null }
  }
  amount += planObj?.price * 12

  if (discountCode) {
    try {
      const discount = await Discount.findOne({
        where: { code: discountCode, enabled: true }
      })
      if (discount) {
        discountId = discount.id
        amount = amount * (1 - discount.amount / 100)
      }
    } catch (error) {}
  }
  return { amount: amount * (1 + TAX), discountId }
}
