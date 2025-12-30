<template>
  <div class="page">
    <UiPageHeader
      title="Scheduling"
      subtitle="Weekly field availability"
      :breadcrumbs="[{ label: 'Scheduling', to: '/scheduling' }]"
    >
      <template #actions>
        <UiButton variant="primary">Add hold</UiButton>
      </template>
    </UiPageHeader>

    <UiCard>
      <template #header>
        <div class="split">
          <div>
            <div class="section-title">Weekly grid</div>
            <div class="text-muted text-sm">Drag-free placeholder schedule</div>
          </div>
          <div class="inline-stack">
            <div class="legend">
              <span class="legend-dot legend-open"></span>
              <span>Open</span>
            </div>
            <div class="legend">
              <span class="legend-dot legend-booked"></span>
              <span>Booked</span>
            </div>
            <div class="legend">
              <span class="legend-dot legend-closed"></span>
              <span>Closed</span>
            </div>
            <UiButton variant="secondary" size="sm" @click="closeField">Close a field</UiButton>
          </div>
        </div>
      </template>

      <div class="schedule-grid">
        <div class="grid-header"></div>
        <div v-for="slot in timeSlots" :key="slot.label" class="grid-header">{{ slot.label }}</div>

        <template v-for="location in locations" :key="location.id">
          <div class="grid-row-label">{{ location.name }}</div>
          <div v-for="slot in timeSlots" :key="`${location.id}-${slot.label}`" class="grid-cell">
            <div v-if="isBooked(location.id, slot.hour)" class="booking">Practice</div>
          </div>
        </template>
      </div>
    </UiCard>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useEventsStore } from '../stores/events'
import { useUiStore } from '../stores/ui'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'

const eventsStore = useEventsStore()
const uiStore = useUiStore()

onMounted(() => {
  eventsStore.load()
})

const timeSlots = [
  { label: '8a', hour: 8 },
  { label: '10a', hour: 10 },
  { label: '12p', hour: 12 },
  { label: '2p', hour: 14 },
  { label: '4p', hour: 16 },
  { label: '6p', hour: 18 },
]

const locations = computed(() => eventsStore.locations.slice(0, 3))

const isBooked = (locationId, hour) => {
  if (!eventsStore.events.length) return false
  return eventsStore.events.some((event) => {
    const start = new Date(event.start)
    return event.locationId === locationId && start.getHours() === hour
  })
}

const closeField = () => {
  uiStore.pushToast({
    title: 'Field closed',
    message: 'Summit Field B is closed for maintenance this weekend.',
    tone: 'warning',
  })
}
</script>

<style scoped>
.schedule-grid {
  display: grid;
  grid-template-columns: 160px repeat(6, minmax(80px, 1fr));
  gap: var(--space-2);
  align-items: center;
}

.grid-header {
  font-size: var(--text-12);
  color: var(--pm-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.grid-row-label {
  font-weight: 600;
}

.grid-cell {
  background: rgba(8, 16, 48, 0.04);
  border-radius: var(--radius-input);
  height: 42px;
  display: grid;
  place-items: center;
  color: var(--pm-slate);
  font-size: var(--text-12);
}

.booking {
  background: rgba(48, 72, 200, 0.2);
  padding: 4px 8px;
  border-radius: var(--radius-pill);
  color: var(--pm-blue);
  font-weight: 600;
}

.legend {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.legend-open {
  background: rgba(8, 16, 48, 0.1);
}

.legend-booked {
  background: rgba(48, 72, 200, 0.5);
}

.legend-closed {
  background: rgba(232, 0, 24, 0.45);
}

.section-title {
  font-weight: 600;
}

@media (max-width: 900px) {
  .schedule-grid {
    grid-template-columns: 120px repeat(6, minmax(60px, 1fr));
    overflow-x: auto;
  }
}
</style>

