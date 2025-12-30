<template>
  <div class="page">
    <UiPageHeader
      title="Registrations"
      :subtitle="subtitleText"
      :breadcrumbs="[{ label: 'Registrations', to: '/registrations' }]"
    >
      <template #actions>
        <UiButton variant="primary">Invite families</UiButton>
      </template>
    </UiPageHeader>

    <div class="page-tabs">
      <UiTabs v-model="activeStatus" :tabs="statusTabs" />
    </div>

    <UiTable :columns="columns" :rows="rows">
      <template #cell-player="{ row }">
        <RouterLink :to="`/registrations/${row.id}`" class="link">{{ row.player }}</RouterLink>
      </template>
      <template #cell-status="{ row }">
        <UiBadge :tone="statusTone(row.status)">{{ row.status }}</UiBadge>
      </template>
    </UiTable>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useBillingStore } from '../stores/billing'
import { useTeamsStore } from '../stores/teams'
import { useUiStore } from '../stores/ui'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiTabs from '../components/ui/UiTabs.vue'

const billingStore = useBillingStore()
const teamsStore = useTeamsStore()
const activeStatus = ref('all')
const ui = useUiStore()

onMounted(async () => {
  await Promise.all([billingStore.load(), teamsStore.load()])
})

const columns = [
  { key: 'player', label: 'Player', sortable: true },
  { key: 'team', label: 'Team' },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'submittedAt', label: 'Submitted' },
]

const rows = computed(() =>
  billingStore.registrations
    .filter((reg) => (activeStatus.value === 'all' ? true : reg.status === activeStatus.value))
    .map((reg) => {
      const player = teamsStore.players.find((p) => p.id === reg.playerId)
      const team = teamsStore.teams.find((t) => t.id === player?.teamId)
      if (ui.globalSearch) {
        const query = ui.globalSearch.toLowerCase()
        const haystack = `${player?.name ?? ''} ${team?.name ?? ''} ${reg.status}`.toLowerCase()
        if (!haystack.includes(query)) {
          return null
        }
      }
      return {
        id: reg.id,
        player: player?.name || 'Unknown',
        team: team?.name || '-',
        status: reg.status,
        submittedAt: reg.submittedAt ? new Date(reg.submittedAt).toLocaleDateString() : '-',
      }
    })
    .filter(Boolean)
)

const statusTone = (status) => {
  if (status === 'paid') return 'success'
  if (status === 'submitted') return 'info'
  if (status === 'started') return 'warning'
  return 'default'
}

const statusTabs = [
  { id: 'all', label: 'All' },
  { id: 'invited', label: 'Invited' },
  { id: 'started', label: 'Started' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'paid', label: 'Paid' },
]

const activeStatusLabel = computed(() => statusTabs.find((tab) => tab.id === activeStatus.value)?.label || 'All')

const subtitleText = computed(() => `Track registration progress and compliance - View: ${activeStatusLabel.value}`)
</script>

<style scoped>
.link {
  color: var(--pm-blue);
  font-weight: 600;
}
</style>


