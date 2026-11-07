import { describe, it, expect, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import HomeView from '@/views/HomeView.vue'

describe('HomeView', () => {
  it('renders properly', () => {
    const wrapper = mount(HomeView, {
      global: {
        mocks: {
          $t: (msg: string) => msg,
          $animate: vi.fn(),
        },
      },
    })
    expect(wrapper.text()).toContain('home@title')
  })
})
