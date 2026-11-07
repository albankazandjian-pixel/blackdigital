import PortfolioView from './PortfolioView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Views/Portfolio',
  component: PortfolioView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<default-layout><story/></default-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof PortfolioView>

export default meta
type Story = StoryObj<typeof meta>

export const Portfolio = {} satisfies Story
