import { defineStore } from 'pinia'
import { roleHomes } from '../constants/roles'
import { roleUsers } from '../mocks/data'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    role: 'director',
    user: roleUsers.director,
    organizationId: 'org-1',
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    roleHomeName: (state) => roleHomes[state.role] || 'director-dashboard',
  },
  actions: {
    loginAs(role) {
      this.role = role
      this.user = roleUsers[role]
    },
    logout() {
      this.user = null
    },
  },
})

