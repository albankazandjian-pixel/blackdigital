import TemplaceChoiceComponent from './TemplateChoice.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { http, HttpResponse } from 'msw'

const meta = {
  title: 'Views/Template Choice',
  component: TemplaceChoiceComponent,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<conversion-layout><story/></conversion-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof TemplaceChoiceComponent>

export default meta
type Story = StoryObj<typeof meta>

export const TemplateChoice = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/template', () => {
          return HttpResponse.json({
            success: true,
            data: {
              blog: ['artistic-blog', 'dark-press', 'koromo', 'signify-dark', 'tracks'],
              shop: ['blackdigital-fashion', 'interiorpress'],
              beauty: ['blackdigital-fashion', 'interiorpress'],
              other: [
                'blackdigital-fashion',
                'darkbiz',
                'dark-press',
                'interiorpress',
                'jetblack',
                'vip-business-dark'
              ],
              entreprise: [
                'bluestreet',
                'darkbiz',
                'interiorpress',
                'jetblack',
                'signify-dark',
                'vip-business-dark'
              ],
              event: ['dark-press', 'koromo'],
              photo: ['interiorpress', 'signify-photography', 'tracks'],
              design: ['interiorpress'],
              restaurant: ['interiorpress'],
              hotel: ['interiorpress'],
              music: ['musicfocus', 'rock-band']
            }
          })
        })
      ]
    }
  }
} satisfies Story
