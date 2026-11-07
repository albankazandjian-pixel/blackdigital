import ContactForm from './ContactForm.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

export default {
  title: 'Forms/Contact',
  component: ContactForm,
  argTypes: {
    onClick: {}
  },
  render: (args) => ({
    components: { ContactForm },
    setup() {
      return { args }
    },
    template: `<ContactForm v-bind="args"/>`
  })
} as Meta<typeof ContactForm>

type Story = StoryObj<typeof ContactForm>

export const Contact: Story = {}
