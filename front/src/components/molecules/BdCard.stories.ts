import BdCardComponent from './BdCard.vue'
import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'

export default {
  title: 'Molecules/BdCard',
  component: BdCardComponent,
  args: {
    onClick: fn()
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['warning', 'info']
    }
  },
  render: (args) => ({
    components: { BdCardComponent },
    setup() {
      return { args }
    },
    template: `<BdCard v-bind="args">
    <template #header>
      HEADER_SLOT
    </template>
    DEFAULT_SLOT
    </BdCard>`
  })
} as Meta<typeof BdCardComponent>

type Story = StoryObj<typeof BdCardComponent>

export const BdCard: Story = {}
