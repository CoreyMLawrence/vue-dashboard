import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    toasts: [],
    navCollapsed: false,
    globalSearch: '',
  }),
  actions: {
    pushToast({ title, message, tone = 'info' }) {
      const id = `toast-${Date.now()}-${Math.random()}`
      this.toasts.push({ id, title, message, tone })
      setTimeout(() => this.removeToast(id), 4000)
    },
    removeToast(id) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id)
    },
    toggleNavCollapsed() {
      this.navCollapsed = !this.navCollapsed
    },
    setNavCollapsed(value) {
      this.navCollapsed = value
    },
    setGlobalSearch(value) {
      this.globalSearch = value
    },
  },
})

