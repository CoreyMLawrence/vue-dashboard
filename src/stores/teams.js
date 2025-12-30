import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useTeamsStore = defineStore('teams', {
  state: () => ({
    teams: [],
    players: [],
    coaches: [],
    parents: [],
    seasonPlans: [],
    practicePlans: [],
    drills: [],
    teamAccounts: [],
    loaded: false,
  }),
  getters: {
    getTeamById: (state) => (id) => state.teams.find((team) => team.id === id),
    getPlayersByTeam: (state) => (teamId) => state.players.filter((player) => player.teamId === teamId),
    getCoachesByTeam: (state) => (teamId) => {
      const team = state.teams.find((item) => item.id === teamId)
      if (!team) return []
      return state.coaches.filter((coach) => team.coachIds.includes(coach.id))
    },
    getSeasonPlanByTeam: (state) => (teamId) => state.seasonPlans.find((plan) => plan.teamId === teamId),
    getPracticePlanByTeam: (state) => (teamId) => state.practicePlans.find((plan) => plan.teamId === teamId),
    getAccountByTeam: (state) => (teamId) => state.teamAccounts.find((acct) => acct.teamId === teamId),
  },
  actions: {
    async load() {
      if (this.loaded) return
      const [teams, players, coaches, parents, seasonPlans, practicePlans, drills, teamAccounts] = await Promise.all([
        api.getTeams(),
        api.getPlayers(),
        api.getCoaches(),
        api.getParents(),
        api.getSeasonPlans(),
        api.getPracticePlans(),
        api.getDrills(),
        api.getTeamAccounts(),
      ])
      this.teams = teams
      this.players = players
      this.coaches = coaches
      this.parents = parents
      this.seasonPlans = seasonPlans
      this.practicePlans = practicePlans
      this.drills = drills
      this.teamAccounts = teamAccounts
      this.loaded = true
    },
  },
})

