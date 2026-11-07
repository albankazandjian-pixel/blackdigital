import LoginView from './LoginView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Views/Login',
  component: LoginView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<default-layout><story/></default-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof LoginView>

export default meta
type Story = StoryObj<typeof meta>

export const Login = {} satisfies Story
