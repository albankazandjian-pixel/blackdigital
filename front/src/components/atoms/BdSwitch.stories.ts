import BdSwitch from './BdSwitch.vue'
import type { Story } from '@storybook/vue3'

export default {
  title: 'Atoms/BdSwitch',
  component: BdSwitch,
  argTypes: {
    ['update:modelValue']: { action: 'update' }
  },
  args: {
    modelValue: true
  }
}

const Template: Story<typeof BdSwitch> = (args) => ({
  components: { BdSwitch },
  setup() {
    return { args }
  },
  template: `<BdSwitch v-bind="args">
    <font-awesome-icon icon="moon" />
  </BdSwitch>`
})

export const Default = Template.bind({})
