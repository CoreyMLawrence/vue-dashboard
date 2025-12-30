<template>
  <div class="page">
    <UiPageHeader
      title="Metrics"
      subtitle="Program health, trends, and recent activity"
      :breadcrumbs="[{ label: 'Metrics', to: '/metrics' }]"
    >
      <template #actions>
        <UiButton variant="primary">Export metrics</UiButton>
      </template>
    </UiPageHeader>

    <section class="card-grid">
      <UiCard>
        <template #header>Total athletes</template>
        <div class="metric">{{ totalPlayers }}</div>
        <div class="text-muted text-sm">Active across all teams</div>
      </UiCard>
      <UiCard>
        <template #header>Open registrations</template>
        <div class="metric">{{ openRegistrations }}</div>
        <div class="text-muted text-sm">Invited or started</div>
      </UiCard>
      <UiCard>
        <template #header>Collections to date</template>
        <div class="metric">{{ totalPayments }}</div>
        <div class="text-muted text-sm">Payments received</div>
      </UiCard>
      <UiCard>
        <template #header>Avg plan completion</template>
        <div class="metric">{{ averageCompletion }}%</div>
        <div class="text-muted text-sm">Season + practice plans</div>
      </UiCard>
    </section>

    <section class="metrics-grid">
      <UiCard>
        <template #header>Registrations trend</template>
        <div class="chart">
          <div class="chart-line">
            <div v-for="(point, index) in registrationTrend" :key="index" class="chart-point" :style="pointStyle(point)"></div>
          </div>
          <div class="chart-axis">
            <span v-for="label in trendLabels" :key="label">{{ label }}</span>
          </div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Payments collected</template>
        <div class="bar-chart">
          <div v-for="(bar, index) in paymentTrend" :key="index" class="bar">
            <div class="bar-fill" :style="{ height: `${bar}%` }"></div>
          </div>
        </div>
        <div class="chart-axis">
          <span v-for="label in trendLabels" :key="label">{{ label }}</span>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Recent additions</template>
        <div class="list">
          <div v-for="item in recentAdditions" :key="item.id" class="list-item">
            <div>
              <div class="list-title">{{ item.title }}</div>
              <div class="text-muted text-xs">{{ item.meta }}</div>
            </div>
            <UiBadge tone="info">New</UiBadge>
          </div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Recent activity</template>
        <div class="list">
          <div v-for="thread in recentThreads" :key="thread.id" class="list-item">
            <div>
              <div class="list-title">{{ thread.subject }}</div>
              <div class="text-muted text-xs">{{ thread.participants.join(', ') }}</div>
            </div>
            <UiBadge v-if="thread.unreadCount" tone="warning">{{ thread.unreadCount }} unread</UiBadge>
          </div>
        </div>
      </UiCard>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useTeamsStore } from '../stores/teams'
import { useBillingStore } from '../stores/billing'
import { useMessagesStore } from '../stores/messages'
import { formatCurrency } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiBadge from '../components/ui/UiBadge.vue'

const teamsStore = useTeamsStore()
const billingStore = useBillingStore()
const messagesStore = useMessagesStore()

onMounted(async () => {
  await Promise.all([
    teamsStore.load(),
    billingStore.load(),
    messagesStore.load(),
  ])
})

const totalPlayers = computed(() => teamsStore.players.length)

const openRegistrations = computed(() =>
  billingStore.registrations.filter((reg) => ['invited', 'started'].includes(reg.status)).length
)

const totalPayments = computed(() =>
  formatCurrency(billingStore.payments.reduce((sum, payment) => sum + payment.amount, 0))
)

const averageCompletion = computed(() => {
  const combined = [...teamsStore.seasonPlans, ...teamsStore.practicePlans]
  if (!combined.length) return 0
  const sum = combined.reduce((total, plan) => total + plan.completion, 0)
  return Math.round(sum / combined.length)
})

const registrationTrend = [35, 48, 55, 62, 76, 88]
const paymentTrend = [28, 45, 55, 68, 80, 90]
const trendLabels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6']

const pointStyle = (value) => ({
  bottom: `${value}%`,
})

const recentAdditions = computed(() => {
  const teamItems = teamsStore.teams.slice(-2).map((team) => ({
    id: team.id,
    title: team.name,
    meta: `${team.level} - ${team.division}`,
  }))
  const playerItems = teamsStore.players.slice(-3).map((player) => ({
    id: player.id,
    title: player.name,
    meta: `Player added to ${teamsStore.getTeamById(player.teamId)?.name || 'team'}`,
  }))
  return [...teamItems, ...playerItems]
})

const recentThreads = computed(() => messagesStore.threads.slice(0, 4))
</script>

<style scoped>
.metric {
  font-size: var(--text-24);
  font-weight: 700;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-4);
}

.chart {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.chart-line {
  position: relative;
  height: 120px;
  background: linear-gradient(180deg, rgba(48, 72, 200, 0.25), rgba(48, 72, 200, 0.02));
  border-radius: var(--radius-card);
}

.chart-point {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--pm-blue);
  transform: translateX(-50%);
}

.chart-point:nth-child(1) { left: 10%; }
.chart-point:nth-child(2) { left: 25%; }
.chart-point:nth-child(3) { left: 40%; }
.chart-point:nth-child(4) { left: 55%; }
.chart-point:nth-child(5) { left: 70%; }
.chart-point:nth-child(6) { left: 85%; }

.chart-axis {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.bar-chart {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: var(--space-2);
  align-items: end;
  height: 140px;
  background: rgba(8, 16, 48, 0.03);
  border-radius: var(--radius-card);
  padding: var(--space-3);
}

.bar {
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.bar-fill {
  width: 100%;
  border-radius: 8px;
  background: rgba(48, 72, 200, 0.6);
}

.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.list-title {
  font-weight: 600;
}
</style>
