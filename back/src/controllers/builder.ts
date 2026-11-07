import { Request, Response } from 'express'
import {
  getHostnameFromInput,
  getDomainInfo,
  getDomainSuggestions
} from '../services/registrarService'
import { ApiResponse, DomainInfo } from '../types'

export const search = async (
  { body }: Request,
  res: Response<ApiResponse<{ matches: DomainInfo[] }>>
) => {
  const domain = body.domain
  const country = body.country
  let matches: DomainInfo[] = []

  const hostname = getHostnameFromInput(domain)
  if (hostname) {
    const info = await getDomainInfo(hostname)
    if (info) {
      matches.push(info)
    }
  } else {
    matches = matches.concat(await getDomainSuggestions(domain, country))
  }

  return res.json({
    success: true,
    data: { matches }
  })
}
