import BdBox from './BdBox.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

export default {
  title: 'Atoms/BdBox',
  component: BdBox,
  argTypes: {
    onClick: {}
  },
  render: (args) => ({
    components: { BdBox },
    setup() {
      return { args }
    },
    template: `<bd-box v-bind="args">some content</bd-box>`
  })
} as Meta<typeof BdBox>

type Story = StoryObj<typeof BdBox>

export const Default: Story = {}

export const Info: Story = {
  args: {
    type: 'info'
  }
}

export const Success: Story = {
  args: {
    type: 'success'
  }
}

export const Warning: Story = {
  args: {
    type: 'warning'
  }
}
