import RegisterView from './RegisterView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Views/Register',
  component: RegisterView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<default-layout><story/></default-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof RegisterView>

export default meta
type Story = StoryObj<typeof meta>

export const Register = {} satisfies Story
