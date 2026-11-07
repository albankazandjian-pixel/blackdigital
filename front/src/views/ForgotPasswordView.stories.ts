import ForgotPasswordView from './ForgotPasswordView.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Views/Forgot Password',
  component: ForgotPasswordView,
  decorators: [
    () => ({
      components: { DefaultLayout },
      template: '<default-layout><story/></default-layout>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof ForgotPasswordView>

export default meta
type Story = StoryObj<typeof meta>

export const ForgotPassword = {} satisfies Story
