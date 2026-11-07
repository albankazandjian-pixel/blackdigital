/// <reference types="vite/client" />
/// <reference types="vite-svg-loader" />

interface ImportMetaEnv {
  readonly VITE_FEATURE_WEBSITECREATION_ENABLED: string
  readonly VITE_FEATURE_WEBSITEDIAGNOSTIC_ENABLED: string
  readonly VITE_FEATURE_DASHBOARD_ENABLED: string
  readonly VITE_FEATURE_USERCREATION_ENABLED: string
  readonly VITE_MATOMO_URL: string
  readonly VITE_MATOMO_SITEID: string
  readonly VITE_APP_STRIPE_PUBLISHABLE_KEY: string

  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
