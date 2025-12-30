<template>
  <div class="page" v-if="team">
    <UiPageHeader
      :title="team.name"
      :subtitle="`${team.level} - ${team.division}`"
      :breadcrumbs="[
        { label: 'Teams', to: '/teams' },
        { label: team.name, to: `/teams/${team.id}` },
      ]"
    >
      <template #actions>
        <div class="inline-stack">
          <UiButton variant="secondary" size="sm">Export roster</UiButton>
          <UiButton variant="primary" @click="$router.push('/messages/inbox')">Message team</UiButton>
        </div>
      </template>
    </UiPageHeader>

    <section class="detail-grid">
      <UiCard>
        <template #header>Roster</template>
        <UiTable :columns="rosterColumns" :rows="rosterRows" />
      </UiCard>

      <UiCard>
        <template #header>Upcoming schedule</template>
        <div class="schedule-list">
          <div v-for="event in schedule" :key="event.id" class="schedule-item">
            <div>
              <div class="schedule-title">{{ event.title }}</div>
              <div class="text-muted text-xs">{{ formatDateTime(event.start) }}</div>
            </div>
            <UiBadge tone="info">{{ event.type }}</UiBadge>
          </div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Staff</template>
        <div class="staff-list">
          <div v-for="coach in coaches" :key="coach.id" class="staff-item">
            <UiAvatar :name="coach.name" :size="32" />
            <div>
              <div class="staff-name">{{ coach.name }}</div>
              <div class="text-muted text-xs">{{ coach.role }}</div>
            </div>
          </div>
        </div>
      </UiCard>

      <UiCard>
        <template #header>Files</template>
        <div class="files-list">
          <div class="file-row">Practice plan - Week 4.pdf</div>
          <div class="file-row">Game film checklist.docx</div>
          <div class="file-row">Volunteer roster.xlsx</div>
        </div>
        <template #footer>
          <UiButton variant="secondary" size="sm">Upload file</UiButton>
        </template>
      </UiCard>
    </section>
  </div>
  <div v-else class="page">
    <UiCard>
      <template #header>Team not found</template>
      <div class="text-muted">Choose another team from the list.</div>
    </UiCard>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTeamsStore } from '../stores/teams'
import { useEventsStore } from '../stores/events'
import { formatDateTime } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiAvatar from '../components/ui/UiAvatar.vue'

const route = useRoute()
const teamsStore = useTeamsStore()
const eventsStore = useEventsStore()

onMounted(async () => {
  await Promise.all([teamsStore.load(), eventsStore.load()])
})

const team = computed(() => teamsStore.getTeamById(route.params.id))
const rosterColumns = [
  { key: 'name', label: 'Player' },
  { key: 'position', label: 'Position' },
  { key: 'jersey', label: 'Jersey' },
  { key: 'status', label: 'Status' },
]

const rosterRows = computed(() =>
  team.value
    ? teamsStore.getPlayersByTeam(team.value.id).map((player) => ({
        id: player.id,
        name: player.name,
        position: player.position,
        jersey: player.jersey,
        status: player.status === 'injury' ? 'Injury' : 'Active',
      }))
    : []
)

const coaches = computed(() => (team.value ? teamsStore.getCoachesByTeam(team.value.id) : []))

const schedule = computed(() =>
  eventsStore.events
    .filter((event) => event.teamId === team.value?.id)
    .slice(0, 4)
)
</script>

<style scoped>
.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-4);
}

.schedule-list,
.staff-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.schedule-item,
.staff-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.schedule-title,
.staff-name {
  font-weight: 600;
}

.staff-item {
  justify-content: flex-start;
  gap: var(--space-2);
}

.files-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  color: var(--pm-slate);
}

.file-row {
  padding: var(--space-2);
  border: 1px dashed var(--pm-border);
  border-radius: var(--radius-input);
}
</style>


