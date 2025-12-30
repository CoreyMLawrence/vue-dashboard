import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: [],
    locations: [],
    loaded: false,
  }),
  getters: {
    getEventById: (state) => (id) => state.events.find((event) => event.id === id),
    upcomingEvents: (state) => {
      const now = new Date()
      return state.events
        .filter((event) => new Date(event.start) >= now)
        .sort((a, b) => new Date(a.start) - new Date(b.start))
    },
    getLocationById: (state) => (id) => state.locations.find((loc) => loc.id === id),
  },
  actions: {
    async load() {
      if (this.loaded) return
      const [events, locations] = await Promise.all([api.getEvents(), api.getLocations()])
      this.events = events
      this.locations = locations
      this.loaded = true
    },
  },
})

