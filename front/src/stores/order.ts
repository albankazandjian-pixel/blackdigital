import { defineStore } from 'pinia'
import { injectStrict } from '@/helpers/injectStrict'
import { apiKey } from '@/types/injectionKeys'

export const orderStore = defineStore('order', () => {
  const api = injectStrict(apiKey)

  async function getTemplates() {
    return await api.get<Record<string, string[]>>('template')
  }

  async function getProducts() {
    return await api.get<OrderPlan[]>('product')
  }

  async function submit(order: Record<string, string>) {
    return await api.post<{
      client_secret: string
      public_order_id: string
      amount: number
    }>('order', order)
  }

  return {
    getTemplates,
    getProducts,
    submit
  }
})
