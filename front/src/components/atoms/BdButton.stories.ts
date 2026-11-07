import BdButton from './BdButton.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'

export default {
  title: 'Atoms/BdButton',
  component: BdButton,
  args: {
    onClick: fn()
  },
  render: (args) => ({
    components: { BdButton },
    setup() {
      return { args }
    },
    template: '<BdButton v-bind="args">Submit</BdButton>'
  })
} as Meta<typeof BdButton>

type Story = StoryObj<typeof BdButton>

export const Default: Story = {}

export const Primary: Story = {
  args: {
    type: 'primary'
  }
}

export const Icon: Story = {
  args: {
    icon: 'user',
    loading: false
  }
}
