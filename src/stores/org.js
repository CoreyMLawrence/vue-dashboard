import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useOrgStore = defineStore('org', {
  state: () => ({
    organizations: [],
    currentOrgId: 'org-1',
    loaded: false,
  }),
  getters: {
    currentOrg: (state) => state.organizations.find((org) => org.id === state.currentOrgId),
  },
  actions: {
    async load() {
      if (this.loaded) return
      this.organizations = await api.getOrganizations()
      this.loaded = true
    },
    setOrg(id) {
      this.currentOrgId = id
    },
  },
})

