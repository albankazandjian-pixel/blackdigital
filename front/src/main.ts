import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import VueMatomo from 'vue-matomo'
import VueLazyLoad from 'vue3-lazyload'
import App from './App.vue'
import router from './router'
import fontawesomeIcons from '@/plugins/fontawesome-icons'
import i18n from '@/plugins/i18n'
import animate from '@/plugins/animate'
import componentLoader from '@/plugins/componentLoader'
import apiPlugin from './plugins/api'

declare global {
  interface Window {
    _paq: string[][]
  }
}

window._paq = window._paq || []

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $animate: (type: string, isVisible: boolean, el: { $el: HTMLElement } | null) => void
    $t(key: string): string
  }
}

const app = createApp(App)

app.use(apiPlugin)

app.use(componentLoader)
app.use(fontawesomeIcons)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(pinia)

app.use(router)

app.use(VueMatomo, {
  router,
  requireConsent: true,
  host: import.meta.env.VITE_MATOMO_URL,
  siteId: import.meta.env.VITE_MATOMO_SITEID,
  debug: process.env.NODE_ENV !== 'production'
})

window._paq.push(['trackPageView'])

app.use(animate)

app.use(i18n)

app.use(VueLazyLoad, {})

app.mount('#app')
