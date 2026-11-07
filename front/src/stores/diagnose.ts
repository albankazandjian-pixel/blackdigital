import { defineStore } from 'pinia'
import ServerError from '@/helpers/ServerError'
import { useRouter } from 'vue-router'
import { injectStrict } from '@/helpers/injectStrict'
import { apiKey } from '@/types/injectionKeys'

export const diagnoseStore = defineStore('diagnose', () => {
  const api = injectStrict(apiKey)

  const router = useRouter()

  async function send(url: string, captcha: string) {
    return await api.post<WebsiteDiagnostic>('diagnose', {
      url,
      captcha
    })
  }

  async function fetchWebsites() {
    return await api.get<WebsiteDiagnostic[]>('diagnose')
  }

  async function fetchWebsite(hostname: string) {
    try {
      return await api.get<WebsiteDiagnostic>(`diagnose/${hostname}`)
    } catch (e) {
      if (e instanceof ServerError) {
        router.push({ name: 'NotFound' })
      }
    }
  }

  return {
    send,
    fetchWebsites,
    fetchWebsite
  }
})
