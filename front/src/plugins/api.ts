import FormError from '@/helpers/FormError'
import ServerError from '@/helpers/ServerError'
import i18n from '@/plugins/i18n'
import { apiKey } from '@/types/injectionKeys'
import type { App } from 'vue'

const api = {
  post: async <T>(url: string, params: Record<string, string | number | boolean>): Promise<T> => {
    const response = await fetch(`/api/${url}`, {
      method: 'POST',
      body: JSON.stringify(params),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      await handleErrorResponse(response)
    }

    return (await response.json()).data
  },

  get: async <T>(
    url: string,
    params?: string | string[][] | URLSearchParams | Record<string, string>
  ): Promise<T> => {
    let parameters = ''
    if (params) {
      parameters = `?${new URLSearchParams(params)}`
    }
    const response = await fetch(`/api/${url}${parameters}`, {
      method: 'GET'
    })
    if (!response.ok) {
      await handleErrorResponse(response)
    }
    return (await response.json()).data
  },

  getRaw: async (
    url: string,
    params?: string | string[][] | URLSearchParams | Record<string, string>
  ): Promise<string> => {
    let parameters = ''
    if (params) {
      parameters = `?${new URLSearchParams(params)}`
    }
    const response = await fetch(`/api/${url}${parameters}`, {
      method: 'GET'
    })
    if (!response.ok) {
      await handleErrorResponse(response)
    }
    return await response.text()
  }
}

const handleErrorResponse = async (response: Response) => {
  if (response.status === 404) {
    throw new ServerError('Not found')
  }
  let validationErrors: ApiValidationError[] = []
  try {
    const { errors }: { errors: ApiValidationError[] } = await response.json()
    validationErrors = errors
    // eslint-disable-next-line no-empty
  } catch (error) {}
  if (validationErrors.length) {
    throw new FormError(
      'Form error',
      validationErrors.reduce<{ [key: string]: string }>(
        (a, v) => ({
          ...a,
          [v.param]: i18n.global.t(`form@${v.msg}_${v.param}`)
        }),
        {}
      )
    )
  } else {
    throw new ServerError(await response.text())
  }
}

export default {
  install: (app: App) => {
    app.provide(apiKey, api)
  }
}
