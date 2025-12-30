import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useFormsStore = defineStore('forms', {
  state: () => ({
    templates: [],
    requests: [],
    loaded: false,
  }),
  getters: {
    pendingRequests: (state) => state.requests.filter((req) => ['sent', 'waiting'].includes(req.status)),
  },
  actions: {
    async load() {
      if (this.loaded) return
      const [templates, requests] = await Promise.all([api.getFormTemplates(), api.getFormRequests()])
      this.templates = templates
      this.requests = requests
      this.loaded = true
    },
    createRequest(payload) {
      const newRequest = {
        id: `fr-${Date.now()}`,
        status: 'sent',
        responses: 0,
        ...payload,
      }
      this.requests.unshift(newRequest)
    },
    updateStatus(id, status) {
      const request = this.requests.find((item) => item.id === id)
      if (request) {
        request.status = status
      }
    },
  },
})

