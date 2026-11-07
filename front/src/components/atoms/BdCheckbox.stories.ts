import BdCheckbox from './BdCheckbox.vue'
import type { Story } from '@storybook/vue3'

export default {
  title: 'Atoms/BdCheckbox',
  component: BdCheckbox,
  argTypes: {
    ['update:modelValue']: { action: 'update' }
  },
  args: {
    id: 'test',
    modelValue: false,
    label: 'Label'
  }
}

const Template: Story<typeof BdCheckbox> = (args) => ({
  components: { BdCheckbox },
  setup() {
    return { args }
  },
  template: `<BdCheckbox v-bind="args">
  Some label
  </BdCheckbox>`
})

export const Default = Template.bind({})
