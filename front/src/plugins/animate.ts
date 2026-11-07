import type { App } from 'vue'

export default {
  install: (app: App) => {
    app.config.globalProperties.$animate = (
      type: string,
      isVisible: boolean,
      el: { $el: HTMLElement } | null
    ) => {
      if (!el) {
        return
      }
      ;(el.$el as HTMLElement).classList.add(`animate-${type}`)
      if (isVisible) {
        ;(el.$el as HTMLElement).classList.add(`animate-${type}--active`)
      }
    }
  },
}
