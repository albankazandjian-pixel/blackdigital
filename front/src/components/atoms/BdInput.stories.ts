import BdInput from './BdInput.vue'
import type { Story } from '@storybook/vue3'

export default {
  title: 'Atoms/BdInput',
  component: BdInput,
  argTypes: {
    ['update:modelValue']: { action: 'update' }
  },
  args: {
    id: 'test',
    modelValue: 'some text',
    label: 'Label'
  }
}

const Template: Story<typeof BdInput> = (args) => ({
  components: { BdInput },
  setup() {
    return { args }
  },
  template: `<BdInput v-bind="args">
  </BdInput>`
})

export const Default = Template.bind({})
