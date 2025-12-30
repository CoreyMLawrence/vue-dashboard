import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import UiButton from '../components/ui/UiButton.vue'

describe('UiButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(UiButton, { slots: { default: 'Click me' } })
    expect(wrapper.text()).toContain('Click me')
  })

  it('applies variant class', () => {
    const wrapper = mount(UiButton, { props: { variant: 'secondary' } })
    expect(wrapper.classes()).toContain('ui-button--secondary')
  })
})

