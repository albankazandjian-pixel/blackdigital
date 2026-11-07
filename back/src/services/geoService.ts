import * as https from 'https'

export const getGeoLocation = async (ip: string): Promise<string> => {
  const query = 'https://ip2c.org/?ip=' + ip

  return new Promise((resolve) => {
    let data = ''

    https.get(query, (res) => {
      res.on('data', (chunk) => {
        data += chunk
      })

      res.on('end', () => {
        const [, iso2] = data.split(';')
        resolve(iso2)
      })
    })
  })
}

export const getEUIsoCodes = [
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'DE',
  'GR',
  'HU',
  'IE',
  'IT',
  'LV',
  'LT',
  'LU',
  'MT',
  'NL',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE'
]

export const getEuropeIsoCodes = [
  ...getEUIsoCodes,
  'AL',
  'AD',
  'AM',
  'BY',
  'BA',
  'FO',
  'GE',
  'GI',
  'IS',
  'IM',
  'XK',
  'LI',
  'MK',
  'MD',
  'MC',
  'ME',
  'NO',
  'RU',
  'SM',
  'RS',
  'CH',
  'TR',
  'UA',
  'GB',
  'VA'
]
