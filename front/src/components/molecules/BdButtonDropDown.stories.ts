import type { Meta, StoryObj } from '@storybook/vue3'
import ButtonDropDown from './BdButtonDropDown.vue'

export default {
  title: 'Molecules/BdButtonDropDown',
  component: ButtonDropDown,
  args: {},
  render: (args) => ({
    components: { ButtonDropDown },
    setup() {
      return { args }
    },
    template: `<ButtonDropDown v-bind="args">default slot
        <template #links>
        <a>link1</a>
        </template>
        </ButtonDropDown>`
  })
} as Meta<typeof ButtonDropDown>

type Story = StoryObj<typeof ButtonDropDown>

export const BdButtonDropDown: Story = {}
