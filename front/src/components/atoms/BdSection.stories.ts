import type { Story } from '@storybook/vue3'
import SectionComponent from './BdSection.vue'

export default {
  title: 'Atoms/BdSection',
  component: SectionComponent,
  argTypes: {
    onClick: {}
  },
  parameters: {
    layout: 'fullscreen'
  }
}

const Template: Story<typeof SectionComponent> = (args) => ({
  components: { SectionComponent },
  setup() {
    return { args }
  },
  template: '<BdSection v-bind="args">default slot</BdSection>'
})

export const Default = Template.bind({})
