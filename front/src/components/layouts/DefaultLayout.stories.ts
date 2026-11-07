import type { Story } from '@storybook/vue3'
import DefaultLayout from './DefaultLayout.vue'

export default {
  title: 'Layouts/Default',
  component: DefaultLayout,
  argTypes: {
    onClick: {}
  },
  parameters: {
    layout: 'fullscreen'
  }
}

export const Default: Story<typeof DefaultLayout> = (args) => ({
  components: { DefaultLayout },
  setup() {
    return { args }
  },
  template: '<default-layout v-bind="args">some content</default-layout>'
})
