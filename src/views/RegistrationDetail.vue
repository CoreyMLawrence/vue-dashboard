<template>
  <div class="page" v-if="registration">
    <UiPageHeader
      :title="`Registration: ${player?.name || 'Player'}`"
      subtitle="Waivers, documents, and payment plan"
      :breadcrumbs="[
        { label: 'Registrations', to: '/registrations' },
        { label: registration.id, to: `/registrations/${registration.id}` },
      ]"
    >
      <template #actions>
        <UiButton variant="primary">Send reminder</UiButton>
      </template>
    </UiPageHeader>

    <section class="detail-grid">
      <UiCard>
        <template #header>Registration status</template>
        <div class="metric">{{ registration.status }}</div>
        <div class="text-muted text-sm">Submitted {{ submittedAt }}</div>
        <template #footer>
          <UiBadge :tone="statusTone(registration.status)">{{ registration.status }}</UiBadge>
        </template>
      </UiCard>

      <UiCard>
        <template #header>Documents</template>
        <div class="list">
          <div class="list-item">Birth certificate - Received</div>
          <div class="list-item">Medical release - Pending</div>
          <div class="list-item">Proof of address - Received</div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Payment plan</template>
        <div class="list">
          <div class="list-item">Initial deposit - {{ depositStatus }}</div>
          <div class="list-item">Installment 1 - {{ installmentStatus }}</div>
          <div class="list-item">Installment 2 - Scheduled</div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Discount/Aid request</template>
        <div class="list">
          <div v-if="aidRequest" class="list-item">
            {{ aidRequest.status }} - {{ aidRequest.amount }} requested
          </div>
          <div v-else class="text-muted">No requests on file.</div>
        </div>
        <template #footer>
          <UiButton variant="secondary" size="sm">Review request</UiButton>
        </template>
      </UiCard>
    </section>
  </div>
  <div v-else class="page">
    <UiCard>
      <template #header>Registration not found</template>
      <div class="text-muted">Select another registration from the list.</div>
    </UiCard>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBillingStore } from '../stores/billing'
import { useTeamsStore } from '../stores/teams'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiBadge from '../components/ui/UiBadge.vue'

const route = useRoute()
const billingStore = useBillingStore()
const teamsStore = useTeamsStore()

onMounted(async () => {
  await Promise.all([billingStore.load(), teamsStore.load()])
})

const registration = computed(() => billingStore.registrations.find((reg) => reg.id === route.params.id))
const player = computed(() => teamsStore.players.find((p) => p.id === registration.value?.playerId))

const submittedAt = computed(() =>
  registration.value?.submittedAt ? new Date(registration.value.submittedAt).toLocaleDateString() : 'Not submitted'
)

const aidRequest = computed(() =>
  billingStore.discountAidRequests.find((req) => req.registrationId === registration.value?.id)
)

const depositStatus = computed(() => (registration.value?.status === 'paid' ? 'Paid' : 'Pending'))
const installmentStatus = computed(() => (registration.value?.status === 'paid' ? 'Paid' : 'Open'))

const statusTone = (status) => {
  if (status === 'paid') return 'success'
  if (status === 'submitted') return 'info'
  if (status === 'started') return 'warning'
  return 'default'
}
</script>

<style scoped>
.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-4);
}

.metric {
  font-size: var(--text-24);
  font-weight: 700;
}

.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  color: var(--pm-slate);
}

.list-item {
  padding: var(--space-2);
  border: 1px dashed var(--pm-border);
  border-radius: var(--radius-input);
}
</style>


