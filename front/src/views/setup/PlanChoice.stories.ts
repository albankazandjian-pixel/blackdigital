import PlanChoiceComponent from './PlanChoice.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { http, HttpResponse } from 'msw'
import productJson from '@/mocks/product.get.json'

const meta = {
  title: 'Views/Plan Choice',
  component: PlanChoiceComponent,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<conversion-layout><story/></conversion-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof PlanChoiceComponent>

export default meta
type Story = StoryObj<typeof meta>

export const PlanChoice = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/product', () => {
          return HttpResponse.json(productJson)
        })
      ]
    }
  }
} satisfies Story
