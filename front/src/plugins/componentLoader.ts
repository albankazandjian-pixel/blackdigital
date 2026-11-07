import type { App, Component } from 'vue'

export default {
  install: (app: App) => {
    const components: Record<string, { default: Component }> = import.meta.glob(
      ['@/components/atoms/*.vue', '@/components/molecules/*.vue', '@/components/layouts/*.vue'],
      {
        eager: true
      }
    )
    Object.entries(components).forEach(([path, definition]: [string, { default: Component }]) => {
      const componentName = path
        ?.split('/')
        .pop()
        ?.replace(/\.\w+$/, '')
      if (componentName) {
        app.component(componentName, definition.default)
      }
    })
  }
}
