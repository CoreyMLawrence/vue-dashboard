import {
  organizations,
  teams,
  players,
  coaches,
  parents,
  events,
  locations,
  messageThreads,
  messages,
  formTemplates,
  formRequests,
  registrations,
  invoices,
  payments,
  discountAidRequests,
  seasonPlans,
  practicePlans,
  drills,
  teamAccounts,
} from './data'

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export const api = {
  async getOrganizations() {
    await delay(200)
    return organizations
  },
  async getTeams() {
    await delay(200)
    return teams
  },
  async getPlayers() {
    await delay(200)
    return players
  },
  async getCoaches() {
    await delay(200)
    return coaches
  },
  async getParents() {
    await delay(200)
    return parents
  },
  async getEvents() {
    await delay(200)
    return events
  },
  async getLocations() {
    await delay(200)
    return locations
  },
  async getMessageThreads() {
    await delay(250)
    return messageThreads
  },
  async getMessages() {
    await delay(250)
    return messages
  },
  async getFormTemplates() {
    await delay(200)
    return formTemplates
  },
  async getFormRequests() {
    await delay(200)
    return formRequests
  },
  async getRegistrations() {
    await delay(200)
    return registrations
  },
  async getInvoices() {
    await delay(200)
    return invoices
  },
  async getPayments() {
    await delay(200)
    return payments
  },
  async getDiscountAidRequests() {
    await delay(200)
    return discountAidRequests
  },
  async getSeasonPlans() {
    await delay(200)
    return seasonPlans
  },
  async getPracticePlans() {
    await delay(200)
    return practicePlans
  },
  async getDrills() {
    await delay(200)
    return drills
  },
  async getTeamAccounts() {
    await delay(200)
    return teamAccounts
  },
}

