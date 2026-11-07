import 'vue-router'

export {}

type MetaTagHTML = {
  name: string
  content: string
}

type MetaTagRDFa = {
  property: string
  content: string
}

declare module 'vue-router' {
  interface RouteMeta {
    metaTags: Array<MetaTagHTML | MetaTagRDFa>
    title: string
    sitemap?: {
      ignoreRoute?: boolean
      slugs?: RouteParamsRaw[]
    }
  }
}
