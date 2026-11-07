import { ParseResultType, parseDomain, fromUrl } from 'parse-domain'
import gandi from './providers/gandi'
import { caching } from 'cache-manager'
import isoTLD from './isoTLD.json'
import { DomainInfo } from '../types'

const provider = new gandi()

export const getHostnameFromInput = (input: string): string | null => {
  const parseResult = parseDomain(fromUrl(input))

  if (parseResult.type === ParseResultType.Listed) {
    const { domain, topLevelDomains } = parseResult
    return domain + '.' + topLevelDomains.join('.')
  }
  return null
}

export const getDomainInfo = async (hostname: string) => {
  const memoryCache = await caching('memory', {
    max: 100,
    ttl: 10 * 1000 /*milliseconds*/
  })
  try {
    const res = await memoryCache.wrap('info' + hostname, async () => {
      return await provider.getDomainInfo(hostname)
    })
    return res
  } catch (err) {
    console.log(err)
  }
  return null
}

export const getDomainSuggestions = async (
  input: string,
  country: string
): Promise<DomainInfo[]> => {
  const tld: DomainInfo[] = []
  tld.push({
    status: 'available',
    price: 0,
    domain: input + '.blackdigital.fr',
    max_duration: 10,
    discount: false
  })
  tld.push(...(await getOtherTLD(input, country)))
  return tld
}

const getCCTLD = (iso: string) => {
  if (iso in isoTLD) {
    return (isoTLD as Record<string, string[]>)[iso]
  }
  return []
}

const getOtherTLD = async (input: string, country: string) => {
  const res = []
  const allowedTLD = await provider.getTLD()
  let preferredTLD = ['com', 'org', 'net', 'io']
  preferredTLD = preferredTLD.concat(getCCTLD(country))
  const tld = allowedTLD.filter((el) => preferredTLD.includes(el))
  for (const i in tld) {
    const d = await getDomainInfo(input + '.' + tld[i])
    if (d && d.status == 'available') {
      res.push(d)
    }
  }
  return res
}
