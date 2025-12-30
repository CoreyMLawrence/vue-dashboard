import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useBillingStore = defineStore('billing', {
  state: () => ({
    registrations: [],
    invoices: [],
    payments: [],
    discountAidRequests: [],
    loaded: false,
  }),
  getters: {
    overdueInvoices: (state) => state.invoices.filter((inv) => inv.status === 'overdue'),
    openInvoices: (state) => state.invoices.filter((inv) => inv.status !== 'paid'),
  },
  actions: {
    async load() {
      if (this.loaded) return
      const [registrations, invoices, payments, discountAidRequests] = await Promise.all([
        api.getRegistrations(),
        api.getInvoices(),
        api.getPayments(),
        api.getDiscountAidRequests(),
      ])
      this.registrations = registrations
      this.invoices = invoices
      this.payments = payments
      this.discountAidRequests = discountAidRequests
      this.loaded = true
    },
  },
})

