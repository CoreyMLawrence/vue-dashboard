<template>
  <div class="page">
    <UiPageHeader
      title="Teams"
      subtitle="Roster, staff, and season planning"
      :breadcrumbs="[{ label: 'Teams', to: '/teams' }]"
    >
      <template #actions>
        <UiButton variant="primary">Create team</UiButton>
      </template>
    </UiPageHeader>

    <UiTable :columns="columns" :rows="rows">
      <template #cell-name="{ row }">
        <RouterLink :to="`/teams/${row.id}`" class="link">{{ row.name }}</RouterLink>
      </template>
      <template #cell-status>
        <UiBadge tone="success">Active</UiBadge>
      </template>
    </UiTable>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTeamsStore } from '../stores/teams'
import { useUiStore } from '../stores/ui'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'

const teamsStore = useTeamsStore()
const ui = useUiStore()

onMounted(() => {
  teamsStore.load()
})

const columns = [
  { key: 'name', label: 'Team', sortable: true },
  { key: 'level', label: 'Level', sortable: true },
  { key: 'division', label: 'Division' },
  { key: 'players', label: 'Players' },
  { key: 'status', label: 'Status' },
]

const rows = computed(() =>
  teamsStore.teams
    .filter((team) => {
      if (!ui.globalSearch) return true
      const query = ui.globalSearch.toLowerCase()
      return [team.name, team.level, team.division].some((value) =>
        String(value).toLowerCase().includes(query)
      )
    })
    .map((team) => ({
      id: team.id,
      name: team.name,
      level: team.level,
      division: team.division,
      players: teamsStore.getPlayersByTeam(team.id).length,
    }))
)
</script>

<style scoped>
.link {
  color: var(--pm-blue);
  font-weight: 600;
}
</style>

