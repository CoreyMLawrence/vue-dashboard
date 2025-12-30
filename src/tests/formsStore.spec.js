import { beforeEach, describe, expect, it } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFormsStore } from '../stores/forms'

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('forms store', () => {
  it('creates a new request', () => {
    const store = useFormsStore()
    store.requests = []
    store.createRequest({
      templateId: 'ft1',
      title: 'Test Request',
      dueAt: new Date().toISOString(),
      recipients: 10,
    })
    expect(store.requests[0].title).toBe('Test Request')
    expect(store.requests[0].status).toBe('sent')
  })
})

