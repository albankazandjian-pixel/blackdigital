import CheckoutView from './CheckoutView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { http, HttpResponse, delay } from 'msw'
import builderJson from '@/mocks/builder.post.json'
import productJson from '@/mocks/product.get.json'
import orderJson from '@/mocks/order.post.json'
import { userStore } from '@/stores/user'
import { builderStore } from '@/stores/builder'

const meta = {
  title: 'Views/Checkout',
  component: CheckoutView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<conversion-layout><story/></conversion-layout>',
      created: () => {
        const storeUser = userStore()
        const storeBuilder = builderStore()
        storeBuilder.template = 'bluestreet'
        storeBuilder.plan = 'standard'
        storeUser.firstName = 'Emmanuel'
        storeUser.lastName = 'Macron'
        storeUser.address1 = `55 rue du Faubourg Saint-Honoré`
        storeUser.zipCode = '75008'
        storeUser.city = 'Paris'
        storeUser.email = 'emmanuel.macron@gouv.fr'
        storeUser.phone = '0612345678'
      }
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof CheckoutView>

export default meta

type Story = StoryObj<typeof meta>

export const Checkout = {
  parameters: {
    msw: {
      handlers: [
        http.post('/api/builder', async () => {
          await delay(1200)
          return HttpResponse.json(builderJson)
        }),
        http.get('/api/product', () => {
          return HttpResponse.json(productJson)
        }),
        http.post('/api/order', () => {
          return HttpResponse.json(orderJson)
        })
      ]
    }
  }
} satisfies Story
