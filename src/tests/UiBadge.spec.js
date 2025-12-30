import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import UiBadge from '../components/ui/UiBadge.vue'

describe('UiBadge', () => {
  it('renders default slot', () => {
    const wrapper = mount(UiBadge, { slots: { default: 'Active' } })
    expect(wrapper.text()).toContain('Active')
  })

  it('applies tone class', () => {
    const wrapper = mount(UiBadge, { props: { tone: 'success' } })
    expect(wrapper.classes()).toContain('ui-badge--success')
  })
})

