import axios, { AxiosInstance } from 'axios'
import { DomainProvider } from './provider'
import { DomainInfo } from '../../types'

export default class implements DomainProvider {
  instance: AxiosInstance
  constructor() {
    this.instance = axios.create({
      baseURL: 'https://api.gandi.net',
      headers: { authorization: `Apikey ${process.env.GANDI_API_KEY}` }
    })
  }

  getTLD = async () => {
    let tld: string[] = []
    try {
      const response = await this.instance.get('/v5/domain/tlds')
      const data = response.data
      tld = data.map((a: { name: string; href: string }) => a.name)
    } catch (error) {
      console.log('error')
    }

    return tld
  }

  getDomainInfo = async (hostname: string): Promise<DomainInfo | null> => {
    try {
      const response = await this.instance.get(
        '/v5/domain/check?name=' + hostname
      )
      const data = response.data as {
        products: {
          name: string
          prices: {
            price_after_taxes: number
            max_duration: number
            duration_unit: string
            discount: boolean
            normal_price_after_taxes: number
          }[]
          process: string
          status: string
          taxes: unknown[]
        }[]
      }
      const product = data.products.find(
        (elem) =>
          elem.name === hostname &&
          elem.process === 'create' &&
          elem.prices[0].duration_unit == 'y'
      )
      if (product) {
        return {
          status: product.status,
          price: product.prices[0].price_after_taxes,
          domain: hostname,
          max_duration: product.prices[0].max_duration,
          discount: product.prices[0].discount,
          ...(product.prices[0].discount && {
            old_price: product.prices[0].normal_price_after_taxes
          })
        }
      }
    } catch (e) {}
    return null
  }

  isSubDomainAvailable = async (fqdn: string, rrset_name: string) => {
    let data = null
    try {
      const response = await this.instance.get(
        `/v5/livedns/domains/${fqdn}/records/${rrset_name}`
      )
      data = response.data
      if (data.length > 0) {
        return false
      } else {
        return true
      }
    } catch (err) {
      console.log(err)
    }
    return false
  }
}
