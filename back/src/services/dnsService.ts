import dns from 'dns/promises'

export const getIP = async (url: string) => {
  const myURL = new URL(url)
  return (await dns.lookup(myURL.hostname)).address
}
