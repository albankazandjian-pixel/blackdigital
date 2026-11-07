import BdTextarea from './BdTextarea.vue'
import type { Story } from '@storybook/vue3'

export default {
  title: 'Atoms/BdTextarea',
  component: BdTextarea,
  argTypes: {
    ['update:modelValue']: { action: 'update' }
  },
  args: {
    id: 'test',
    modelValue: 'some message',
    label: 'Label'
  }
}

const Template: Story<typeof BdTextarea> = (args) => ({
  components: { BdTextarea },
  setup() {
    return { args }
  },
  template: `<BdTextarea v-bind="args">
  </BdTextarea>`
})

export const Default = Template.bind({})
