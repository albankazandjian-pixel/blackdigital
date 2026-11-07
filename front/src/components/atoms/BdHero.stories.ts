import type { Story } from '@storybook/vue3'
import HeroComponent from './BdHero.vue'

export default {
  title: 'Atoms/BdHero',
  component: HeroComponent,
  argTypes: {
    onClick: {}
  },
  parameters: {
    layout: 'fullscreen'
  }
}

const Template: Story<typeof HeroComponent> = (args) => ({
  components: { HeroComponent },
  setup() {
    return { args }
  },
  template: '<hero v-bind="args"><BdBox type="info">some content</BdBox></hero>'
})

export const Default = Template.bind({})

export const Info = Template.bind({})
Info.args = {
  type: 'info'
}

export const Warning = Template.bind({})
Warning.args = {
  type: 'warning'
}
