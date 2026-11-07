import type { Story } from '@storybook/vue3'
import TileComponent from './BdTile.vue'

export default {
  title: 'Molecules/BdTile',
  component: TileComponent,
  argTypes: {
    onClick: {},
    type: { control: 'select', options: ['info', 'success', 'warning'] }
  },
  args: {
    type: 'info',
    media: {
      url: 'https://picsum.photos/128',
      alt: 'image alternate text'
    },
    title: 'title'
  }
}

const Template: Story<typeof TileComponent> = (args) => ({
  components: { TileComponent },
  setup() {
    return { args }
  },
  template: `<BdTile v-bind="args">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </BdTile>`
})

export const Default = Template.bind({})
