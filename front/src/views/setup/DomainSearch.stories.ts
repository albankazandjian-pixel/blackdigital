import DomainSearchComponent from './DomainSearch.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { http, HttpResponse, delay } from 'msw'
import builderJson from '@/mocks/builder.post.json'

const meta = {
  title: 'Views/Domain Search',
  component: DomainSearchComponent,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<conversion-layout><story/></conversion-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof DomainSearchComponent>

export default meta
type Story = StoryObj<typeof meta>

export const DomainSearch = {
  parameters: {
    msw: {
      handlers: [
        http.post('/api/builder', async () => {
          await delay(1200)
          return HttpResponse.json(builderJson)
        })
      ]
    }
  }
} satisfies Story
