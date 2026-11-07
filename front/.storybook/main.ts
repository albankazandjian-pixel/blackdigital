import type { StorybookConfig } from '@storybook/vue3-vite'
import path from 'path'
import { mergeConfig } from 'vite'

const config: StorybookConfig = {
  async viteFinal(config) {
    // return the customized config
    return mergeConfig(config, {
      // customize the Vite config here
      resolve: {
        alias: { '@': path.resolve(__dirname, '../src/') }
      },
      css: {
        postcss: null,
        preprocessorOptions: {
          scss: {
            additionalData: `
                @import '../src/assets/_variables.scss';
              `
          }
        }
      }
    })
  },
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@chromatic-com/storybook'
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {}
  },
  docs: {}
}
export default config
