import type { Story } from '@storybook/vue3'
import ConsentComponent from './BdConsent.vue'

export default {
  title: 'Molecules/BdConsent',
  component: ConsentComponent,
  argTypes: {
    onClick: {}
  },
  args: {},
  parameters: {
    layout: 'fullscreen'
  }
}

const Template: Story<typeof ConsentComponent> = (args) => ({
  components: { ConsentComponent },
  setup() {
    return { args }
  },
  template: '<BdConsent v-bind="args">default slot</BdConsent>'
})

export const BdConsent = Template.bind({})
