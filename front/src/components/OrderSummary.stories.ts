import OrderSummaryComponent from './OrderSummary.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { http, HttpResponse, delay } from 'msw'
import builderJson from '@/mocks/builder.post.json'
import productJson from '@/mocks/product.get.json'
import { builderStore } from '@/stores/builder'

export default {
  title: 'Forms/Order Summary',
  component: OrderSummaryComponent,
  argTypes: {
    onClick: {},
    plan: {
      options: ['standard', 'premium']
    }
  },
  args: {
    plan: 'standard'
  },
  render: (args) => ({
    components: { OrderSummaryComponent },
    setup() {
      return { args }
    },
    created: () => {
      const storeBuilder = builderStore()
      storeBuilder.template = 'bluestreet'
    },
    template: `<suspense><order-summary-component v-bind="args"/></suspense>`
  })
} as Meta<typeof OrderSummaryComponent>

type Story = StoryObj<typeof OrderSummaryComponent>

export const OrderSummary = {
  parameters: {
    msw: {
      handlers: [
        http.post('/api/builder', async () => {
          await delay(1200)
          return HttpResponse.json(builderJson)
        }),
        http.get('/api/product', () => {
          return HttpResponse.json(productJson)
        })
      ]
    }
  }
} satisfies Story
