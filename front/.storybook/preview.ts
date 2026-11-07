import { type Preview, setup } from '@storybook/vue3'
import '@/assets/_reset.scss'
import '@/assets/_theme.scss'
import i18n from '@/plugins/i18n'
import componentLoader from '@/plugins/componentLoader'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import router from '@/router'
import animate from '@/plugins/animate'
import fontawesomeIcons from '@/plugins/fontawesome-icons'
import api from '@/plugins/api'
import VueLazyLoad from 'vue3-lazyload'
import VueMatomo from 'vue-matomo'
import { initialize, mswLoader } from 'msw-storybook-addon'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

/*
 * Initializes MSW
 * See https://github.com/mswjs/msw-storybook-addon#configuring-msw
 * to learn how to customize it
 */
initialize({
  quiet: true
})

setup((app) => {
  app.use(componentLoader)
  app.use(fontawesomeIcons)
  app.use(pinia)
  app.use(api)
  app.use(router)
  app.use(VueLazyLoad, {})
  app.use(VueMatomo, {
    router,
    requireConsent: true,
    host: import.meta.env.VITE_MATOMO_URL,
    siteId: import.meta.env.VITE_MATOMO_SITEID
  })
  app.use(animate)
  app.use(i18n)
})

const customViewports = {
  Mobile: {
    name: 'Mobile - iPhone 5',
    styles: {
      width: '320px',
      height: '568px'
    }
  },
  Tablet: {
    name: 'Tablet',
    styles: {
      width: '768px',
      height: '1024px'
    }
  },
  Desktop: {
    name: 'Desktop',
    styles: {
      width: '1280px',
      height: '720px'
    }
  }
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    },
    viewport: { viewports: customViewports }
  },
  loaders: [mswLoader]
}

export default preview
