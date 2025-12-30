<template>
  <div class="page">
    <UiPageHeader
      title="Parent & Player Home"
      subtitle="Track upcoming events, messages, and registration tasks"
      :breadcrumbs="[{ label: 'Parent', to: '/parent/home' }]"
    >
      <template #actions>
        <UiButton variant="primary" @click="$router.push('/payments')">Pay now</UiButton>
      </template>
    </UiPageHeader>

    <UiCard class="next-action">
      <template #header>Next action</template>
      <div class="next-action-body">
        <div>
          <div class="next-action-title">{{ nextAction.title }}</div>
          <div class="text-muted text-sm">{{ nextAction.detail }}</div>
        </div>
        <UiButton v-if="nextAction.action" variant="secondary" size="sm" @click="nextAction.action">
          {{ nextAction.cta }}
        </UiButton>
      </div>
    </UiCard>

    <section class="parent-layout">
      <div class="parent-main">
        <UiCard>
          <template #header>Upcoming events</template>
          <div class="event-list">
            <div v-for="event in upcoming" :key="event.id" class="event-row">
              <div>
                <div class="event-title">{{ event.title }}</div>
                <div class="text-muted text-xs">{{ formatDateTime(event.start) }}</div>
              </div>
              <UiBadge tone="info">{{ event.type }}</UiBadge>
            </div>
          </div>
        </UiCard>

        <UiCard>
          <template #header>Inbox preview</template>
          <div class="event-list">
            <div v-for="thread in threads" :key="thread.id" class="event-row">
              <div>
                <div class="event-title">{{ thread.subject }}</div>
                <div class="text-muted text-xs">{{ thread.participants.join(', ') }}</div>
              </div>
              <UiBadge v-if="thread.unreadCount" tone="warning">{{ thread.unreadCount }} new</UiBadge>
            </div>
          </div>
          <template #footer>
            <UiButton variant="secondary" size="sm" @click="$router.push('/messages/inbox')">Open inbox</UiButton>
          </template>
        </UiCard>
      </div>

      <div class="parent-side">
        <UiCard>
          <template #header>Complete registration</template>
          <div class="checklist">
            <UiCheckbox v-for="item in checklist" :key="item.id" v-model="item.done">
              {{ item.label }}
            </UiCheckbox>
          </div>
        </UiCard>

        <UiCard>
          <template #header>Payments due</template>
          <div class="metric">{{ outstandingBalances }}</div>
          <div class="text-muted text-sm">
            {{ overdueCount }} overdue - Next due {{ nextDueDate }}
          </div>
          <template #footer>
            <UiButton variant="primary" size="sm" @click="$router.push('/payments')">Pay now</UiButton>
          </template>
        </UiCard>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useEventsStore } from '../stores/events'
import { useMessagesStore } from '../stores/messages'
import { useBillingStore } from '../stores/billing'
import { formatCurrency, formatDateTime } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiCheckbox from '../components/ui/UiCheckbox.vue'

const eventsStore = useEventsStore()
const messagesStore = useMessagesStore()
const billingStore = useBillingStore()
const router = useRouter()

const checklist = reactive([
  { id: 'c1', label: 'Upload medical form', done: false },
  { id: 'c2', label: 'Review travel waiver', done: true },
  { id: 'c3', label: 'Confirm uniform size', done: false },
])

onMounted(async () => {
  await Promise.all([eventsStore.load(), messagesStore.load(), billingStore.load()])
})

const upcoming = computed(() => eventsStore.upcomingEvents.slice(0, 4))
const threads = computed(() => messagesStore.threads.slice(0, 3))

const outstandingBalances = computed(() => {
  const total = billingStore.openInvoices.reduce((sum, inv) => sum + inv.amount, 0)
  return formatCurrency(total)
})

const overdueCount = computed(() => billingStore.overdueInvoices.length)

const nextDueDate = computed(() => {
  const nextInvoice = billingStore.openInvoices
    .slice()
    .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt))[0]
  return nextInvoice?.dueAt ? new Date(nextInvoice.dueAt).toLocaleDateString() : '-'
})

const nextAction = computed(() => {
  if (billingStore.overdueInvoices.length) {
    return {
      title: 'Resolve overdue balance',
      detail: 'Payment is overdue for one or more registrations.',
      cta: 'Pay now',
      action: () => router.push('/payments'),
    }
  }
  const openItem = checklist.find((item) => !item.done)
  if (openItem) {
    return {
      title: openItem.label,
      detail: 'Complete this to stay game-ready.',
      cta: 'View checklist',
      action: null,
    }
  }
  return {
    title: 'All caught up',
    detail: 'No urgent tasks at the moment.',
    cta: 'View inbox',
    action: () => router.push('/messages/inbox'),
  }
})
</script>

<style scoped>
.parent-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--space-4);
}

.next-action {
  border-left: 4px solid var(--pm-blue);
}

.next-action-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.next-action-title {
  font-size: var(--text-20);
  font-weight: 600;
}

.parent-main,
.parent-side {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.event-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.event-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.event-title {
  font-weight: 600;
}

.checklist {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.metric {
  font-size: var(--text-24);
  font-weight: 700;
}

@media (max-width: 1000px) {
  .parent-layout {
    grid-template-columns: 1fr;
  }
}
</style>

