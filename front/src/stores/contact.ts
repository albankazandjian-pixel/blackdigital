import { defineStore } from 'pinia'
import { apiKey } from '@/types/injectionKeys'
import { injectStrict } from '@/helpers/injectStrict'

export const contactStore = defineStore('contact', () => {
  const api = injectStrict(apiKey)

  async function contact({
    name,
    company,
    email,
    phone,
    message,
    terms
  }: Record<string, string | number | boolean>) {
    await api.post<{ messageId: string }>('contact', {
      name,
      company,
      email,
      phone,
      message,
      terms
    })
  }

  async function contactSupport(topic: string, message: string) {
    await api.post('contact/support', {
      topic,
      message
    })
  }

  return {
    contact,
    contactSupport
  }
})
