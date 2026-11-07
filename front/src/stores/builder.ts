import { defineStore } from 'pinia'
import { apiKey } from '@/types/injectionKeys'
import { injectStrict } from '@/helpers/injectStrict'
import { ref } from 'vue'

export const builderStore = defineStore(
  'builder',
  () => {
    const api = injectStrict(apiKey)

    const country = ref<string>(window.navigator.language.split('-')[1].toUpperCase() ?? 'FR')

    const domain = ref<string | null>(null)

    const newDomain = ref<boolean>(true)

    const websiteType = ref<string | null>(null)

    const brand = ref<string | null>(null)

    const template = ref<string | null>(null)

    const plan = ref<string | null>(null)

    async function search(domain: string, country: string) {
      return await api.post<{ matches: DomainInfo[] }>('builder', { domain, country })
    }

    return {
      country,
      domain,
      newDomain,
      websiteType,
      brand,
      template,
      plan,
      search
    }
  },
  {
    ...(typeof window !== 'undefined' && {
      persist: {
        storage: sessionStorage,
        paths: ['country', 'domain', 'newDomain', 'websiteType', 'brand', 'template', 'plan']
      }
    })
  }
)
