export interface DomainProvider {
  getTLD: () => Promise<string[]>
  getDomainInfo: (hostname: string) => void
  isSubDomainAvailable: (fqdn: string, rrset_name: string) => Promise<boolean>
}
