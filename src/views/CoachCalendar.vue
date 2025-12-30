<template>
  <div class="page">
    <UiPageHeader
      title="Coach Calendar"
      subtitle="Plan the week, confirm attendance, and communicate with families"
      :breadcrumbs="[{ label: 'Coach', to: '/coach/calendar' }]"
    >
      <template #actions>
        <UiButton variant="primary">Add event</UiButton>
      </template>
    </UiPageHeader>

    <UiCard>
      <template #header>Filters</template>
      <div class="filter-row">
        <UiSelect label="Team" :options="teamOptions" v-model="selectedTeam" />
        <UiSelect label="Event type" :options="typeOptions" v-model="selectedType" />
        <UiSelect label="Location" :options="locationOptions" v-model="selectedLocation" />
      </div>
    </UiCard>

    <section class="calendar-layout">
      <div class="calendar-grid">
        <div class="calendar-day" v-for="day in weekDays" :key="day.label">
          <div class="day-header">
            <div class="day-name">{{ day.label }}</div>
            <div class="day-date text-muted text-sm">{{ day.date }}</div>
          </div>
          <div class="day-events">
            <button
              v-for="event in eventsByDay(day.iso)"
              :key="event.id"
              class="event-card"
              @click="openEvent(event)"
            >
              <div class="event-title">{{ event.title }}</div>
              <div class="event-meta">
                {{ formatTime(event.start) }} - {{ eventTypeLabel(event.type) }}
              </div>
            </button>
            <UiEmptyState
              v-if="eventsByDay(day.iso).length === 0"
              title="No sessions"
              description="Use free time for recovery"
            />
          </div>
        </div>
      </div>

      <div class="side-panel">
        <UiCard>
          <template #header>My teams</template>
          <div class="team-list">
            <div v-for="team in coachTeams" :key="team.id" class="team-item">
              <div>
                <div class="team-name">{{ team.name }}</div>
                <div class="text-muted text-xs">{{ team.level }} - {{ team.division }}</div>
              </div>
              <UiBadge tone="info">Active</UiBadge>
            </div>
          </div>
        </UiCard>

        <UiCard>
          <template #header>Attendance updates</template>
          <div class="attendance-list">
            <div v-for="update in attendanceUpdates" :key="update.id" class="attendance-item">
              <div>
                <div class="attendance-title">{{ update.title }}</div>
                <div class="text-muted text-xs">{{ update.detail }}</div>
              </div>
              <UiBadge :tone="update.tone">{{ update.status }}</UiBadge>
            </div>
          </div>
        </UiCard>
      </div>
    </section>

    <UiDrawer v-model="showEventDrawer" title="Event details">
      <template v-if="activeEvent">
        <div class="drawer-block">
          <div class="drawer-title">{{ activeEvent.title }}</div>
          <div class="text-muted">{{ formatDateTime(activeEvent.start) }} - {{ formatTime(activeEvent.end) }}</div>
        </div>
        <div class="drawer-block">
          <div class="drawer-label">Location</div>
          <div>{{ eventLocation(activeEvent.locationId) }}</div>
        </div>
        <div class="drawer-block">
          <div class="drawer-label">Focus</div>
          <div class="text-muted">Quick transitions, finishing, and set-piece reps.</div>
        </div>
        <UiButton variant="primary">Confirm attendance</UiButton>
      </template>
    </UiDrawer>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useEventsStore } from '../stores/events'
import { useTeamsStore } from '../stores/teams'
import { formatDate, formatDateTime, formatTime } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiDrawer from '../components/ui/UiDrawer.vue'
import UiEmptyState from '../components/ui/UiEmptyState.vue'
import UiSelect from '../components/ui/UiSelect.vue'

const eventsStore = useEventsStore()
const teamsStore = useTeamsStore()

const showEventDrawer = ref(false)
const activeEvent = ref(null)
const selectedTeam = ref('all')
const selectedType = ref('all')
const selectedLocation = ref('all')

onMounted(async () => {
  await Promise.all([eventsStore.load(), teamsStore.load()])
})

const weekDays = computed(() => {
  const today = new Date()
  const start = new Date(today)
  const day = start.getDay()
  const diff = day === 0 ? -6 : 1 - day
  start.setDate(start.getDate() + diff)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return {
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      date: formatDate(date.toISOString()),
      iso: date.toDateString(),
    }
  })
})

const coachTeams = computed(() => teamsStore.teams.slice(0, 2))

const eventsByDay = (dayKey) =>
  eventsStore.events.filter((event) => {
    const eventDate = new Date(event.start)
    const matchesDay = eventDate.toDateString() === dayKey
    const matchesTeam =
      selectedTeam.value === 'all' ||
      !event.teamId ||
      event.teamId === selectedTeam.value
    const matchesType = selectedType.value === 'all' || event.type === selectedType.value
    const matchesLocation = selectedLocation.value === 'all' || event.locationId === selectedLocation.value
    return matchesDay && matchesTeam && matchesType && matchesLocation
  })

const openEvent = (event) => {
  activeEvent.value = event
  showEventDrawer.value = true
}

const eventLocation = (locationId) => eventsStore.getLocationById(locationId)?.name || 'TBD'

const eventTypeLabel = (type) =>
  ({ practice: 'Practice', game: 'Game day', meeting: 'Meeting' }[type] || 'Session')

const attendanceUpdates = [
  { id: 'a1', title: 'Cameron Diaz marked out', detail: 'Hawks - Saturday match', status: 'Excused', tone: 'warning' },
  { id: 'a2', title: 'Alex Brooks confirmed', detail: 'Eagles - Practice today', status: 'Ready', tone: 'success' },
  { id: 'a3', title: 'Uniform reminder sent', detail: 'Rockets - League opener', status: 'Sent', tone: 'info' },
]

const teamOptions = computed(() => [
  { label: 'All teams', value: 'all' },
  ...coachTeams.value.map((team) => ({ label: team.name, value: team.id })),
])

const typeOptions = [
  { label: 'All types', value: 'all' },
  { label: 'Practice', value: 'practice' },
  { label: 'Game', value: 'game' },
  { label: 'Meeting', value: 'meeting' },
]

const locationOptions = computed(() => [
  { label: 'All locations', value: 'all' },
  ...eventsStore.locations.map((location) => ({ label: location.name, value: location.id })),
])
</script>

<style scoped>
.calendar-layout {
  display: grid;
  grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);
  gap: var(--space-4);
}

.filter-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
}

.calendar-day {
  background: white;
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-card);
  padding: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.day-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.day-name {
  font-weight: 600;
}

.day-events {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.event-card {
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-input);
  padding: var(--space-2);
  background: rgba(48, 72, 200, 0.06);
  text-align: left;
  cursor: pointer;
}

.event-title {
  font-weight: 600;
}

.event-meta {
  font-size: var(--text-12);
  color: var(--pm-slate);
}

.side-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.team-list,
.attendance-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.team-item,
.attendance-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.team-name,
.attendance-title {
  font-weight: 600;
}

.drawer-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.drawer-title {
  font-size: var(--text-20);
  font-weight: 600;
}

.drawer-label {
  font-size: var(--text-12);
  color: var(--pm-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

@media (max-width: 1000px) {
  .calendar-layout {
    grid-template-columns: 1fr;
  }
}
</style>


