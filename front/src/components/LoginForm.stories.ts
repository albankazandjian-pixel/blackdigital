import LoginForm from './LoginForm.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

export default {
  title: 'Forms/Login',
  component: LoginForm,
  argTypes: {
    onClick: {}
  },
  render: (args) => ({
    components: { LoginForm },
    setup() {
      return { args }
    },
    template: `<login-form v-bind="args"/>`
  })
} as Meta<typeof LoginForm>

type Story = StoryObj<typeof LoginForm>

export const Login: Story = {}
