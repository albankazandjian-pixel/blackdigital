import AboutView from './AboutView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Views/About',
  component: AboutView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<default-layout><story/></default-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof AboutView>

export default meta

type Story = StoryObj<typeof meta>

export const About = {} satisfies Story
