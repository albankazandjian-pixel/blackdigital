import { config } from '@vue/test-utils'
import ComponentLoader from './src/plugins/componentLoader'
import FontAwesomeIcons from './src/plugins/fontawesome-icons'
import { createPinia } from 'pinia'
import apiPlugin from './src/plugins/api'
import router from './src/router'

config.global.plugins = [ComponentLoader, FontAwesomeIcons, createPinia(), apiPlugin, router]

config.global.directives.lazy = {}
