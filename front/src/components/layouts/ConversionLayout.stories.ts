import type { Meta, StoryObj } from '@storybook/vue3'
import ConversionLayout from './ConversionLayout.vue'

export default {
  title: 'Layouts/Conversion',
  component: ConversionLayout,
  argTypes: {
    onClick: {}
  },
  parameters: {
    layout: 'fullscreen'
  },
  render: (args) => ({
    components: { ConversionLayout },
    setup() {
      return { args }
    },
    template: `<conversion-layout v-bind="args">
      DEFAULT_SLOT
    </conversion-layout>`
  })
} as Meta<typeof ConversionLayout>

type Story = StoryObj<typeof ConversionLayout>

export const Conversion: Story = {}
