<template>
  <div class="page">
    <UiPageHeader
      title="Director Dashboard"
      subtitle="Season pulse, compliance, and financial health in one view"
      :breadcrumbs="[{ label: 'Director', to: '/director/dashboard' }]"
    >
      <template #actions>
        <UiButton variant="primary" @click="showQuickActions = true">Create Action</UiButton>
      </template>
    </UiPageHeader>

    <section class="card-grid">
      <UiCard>
        <template #header>Registrations open</template>
        <div class="metric">{{ registrationOpen }}</div>
        <div class="text-muted text-sm">Invited or started</div>
        <template #footer>
          <UiButton variant="secondary" size="sm" @click="$router.push('/registrations')">
            View registrations
          </UiButton>
        </template>
      </UiCard>
      <UiCard>
        <template #header>Outstanding balances</template>
        <div class="metric">{{ outstandingBalances }}</div>
        <div class="text-muted text-sm">Overdue + open invoices</div>
        <template #footer>
          <UiButton variant="secondary" size="sm" @click="$router.push('/payments')">
            View payments
          </UiButton>
        </template>
      </UiCard>
      <UiCard>
        <template #header>Upcoming events</template>
        <div class="metric">{{ upcomingEvents }}</div>
        <div class="text-muted text-sm">Next 7 days</div>
        <template #footer>
          <UiButton variant="secondary" size="sm" @click="$router.push('/scheduling')">
            View schedule
          </UiButton>
        </template>
      </UiCard>
      <UiCard>
        <template #header>Form requests pending</template>
        <div class="metric">{{ pendingForms }}</div>
        <div class="text-muted text-sm">Needs attention</div>
        <template #footer>
          <UiButton variant="secondary" size="sm" @click="$router.push('/forms')">
            Review forms
          </UiButton>
        </template>
      </UiCard>
    </section>

    <section class="page-section">
      <div class="split">
        <h2 class="section-title">Director view</h2>
        <div class="inline-stack">
          <UiButton variant="secondary" size="sm" @click="showQuickActions = true">Quick actions</UiButton>
          <UiButton variant="ghost" size="sm" @click="refresh">Refresh</UiButton>
        </div>
      </div>
      <UiTable :columns="directorColumns" :rows="directorRows" @row-click="goToTeam">
        <template #cell-formStatus="{ row }">
          <UiBadge :tone="statusTone(row.formStatus)">{{ row.formStatus }}</UiBadge>
        </template>
      </UiTable>
    </section>

    <section class="page-section">
      <h2 class="section-title">Quick actions</h2>
      <div class="quick-actions">
        <UiCard>
          <template #header>Create form request</template>
          <div class="text-muted text-sm">Kick off a waiver or survey in minutes.</div>
          <template #footer>
            <UiButton variant="primary" size="sm" @click="$router.push('/forms/new-request')">Start request</UiButton>
          </template>
        </UiCard>
        <UiCard>
          <template #header>Message a segment</template>
          <div class="text-muted text-sm">Send updates to a specific team or role.</div>
          <template #footer>
            <UiButton variant="secondary" size="sm" @click="$router.push('/messages/inbox')">Open inbox</UiButton>
          </template>
        </UiCard>
        <UiCard>
          <template #header>View payments</template>
          <div class="text-muted text-sm">Track open invoices and overdue payments.</div>
          <template #footer>
            <UiButton variant="secondary" size="sm" @click="$router.push('/payments')">Review billing</UiButton>
          </template>
        </UiCard>
      </div>
    </section>

    <UiModal v-model="showQuickActions" title="Director quick actions">
      <div class="modal-actions">
        <UiButton variant="primary" @click="$router.push('/forms/new-request')">Create form request</UiButton>
        <UiButton variant="secondary" @click="$router.push('/messages/inbox')">Message segment</UiButton>
        <UiButton variant="ghost" @click="showQuickActions = false">Cancel</UiButton>
      </div>
    </UiModal>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTeamsStore } from '../stores/teams'
import { useEventsStore } from '../stores/events'
import { useFormsStore } from '../stores/forms'
import { useBillingStore } from '../stores/billing'
import { formatCurrency, formatDate } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiModal from '../components/ui/UiModal.vue'

const teamsStore = useTeamsStore()
const eventsStore = useEventsStore()
const formsStore = useFormsStore()
const billingStore = useBillingStore()
const router = useRouter()

const showQuickActions = ref(false)

onMounted(async () => {
  await Promise.all([
    teamsStore.load(),
    eventsStore.load(),
    formsStore.load(),
    billingStore.load(),
  ])
})

const registrationOpen = computed(() =>
  billingStore.registrations.filter((reg) => ['invited', 'started'].includes(reg.status)).length
)

const outstandingBalances = computed(() => {
  const total = billingStore.openInvoices.reduce((sum, inv) => sum + inv.amount, 0)
  return formatCurrency(total)
})

const upcomingEvents = computed(() => eventsStore.upcomingEvents.slice(0, 7).length)

const pendingForms = computed(() => formsStore.pendingRequests.length)

const directorColumns = [
  { key: 'team', label: 'Team', sortable: true },
  { key: 'seasonPlan', label: 'Season plan', sortable: true },
  { key: 'practicePlan', label: 'Practice plan', sortable: true },
  { key: 'nextGame', label: 'Next game', sortable: true },
  { key: 'lastResult', label: 'Last result' },
  { key: 'formStatus', label: 'Form status' },
]

const directorRows = computed(() =>
  teamsStore.teams.map((team) => {
    const seasonPlan = teamsStore.getSeasonPlanByTeam(team.id)
    const practicePlan = teamsStore.getPracticePlanByTeam(team.id)
    const nextGame = eventsStore.getEventById(team.nextGameId)
    return {
      id: team.id,
      team: team.name,
      seasonPlan: seasonPlan ? `${seasonPlan.completion}%` : '-',
      practicePlan: practicePlan ? `${practicePlan.completion}%` : '-',
      nextGame: nextGame ? `${formatDate(nextGame.start)} - ${nextGame.title}` : '-',
      lastResult: team.lastResult,
      formStatus: team.id === 't1' ? 'Waiting' : team.id === 't2' ? 'Sent' : 'Approved',
    }
  })
)

const statusTone = (status) => {
  if (status === 'Approved') return 'success'
  if (status === 'Waiting') return 'warning'
  return 'info'
}

const refresh = () => {
  showQuickActions.value = true
}

const goToTeam = (row) => {
  if (row?.id) {
    router.push(`/teams/${row.id}`)
  }
}
</script>

<style scoped>
.section-title {
  margin: 0;
  font-size: var(--text-20);
}

.metric {
  font-size: var(--text-24);
  font-weight: 700;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-4);
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
</style>




