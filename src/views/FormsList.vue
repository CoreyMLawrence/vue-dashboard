<template>
  <div class="page">
    <UiPageHeader
      title="Forms"
      :subtitle="subtitleText"
      :breadcrumbs="[{ label: 'Forms', to: '/forms' }]"
    >
      <template #actions>
        <UiButton variant="primary" @click="$router.push('/forms/new-request')">New request</UiButton>
      </template>
    </UiPageHeader>

    <section class="page-section">
      <h2 class="section-title">Templates</h2>
      <div class="card-grid">
        <UiCard v-for="template in formsStore.templates" :key="template.id">
          <template #header>{{ template.name }}</template>
          <div class="text-muted text-sm">{{ template.category }} - Default {{ template.defaultDueDays }} days</div>
          <template #footer>
            <UiButton variant="secondary" size="sm" @click="$router.push('/forms/new-request')">Use template</UiButton>
          </template>
        </UiCard>
      </div>
    </section>

    <section class="page-section">
      <div class="split">
        <h2 class="section-title">Requests</h2>
        <div class="inline-stack">
          <UiBadge tone="info">View: {{ activeStatusLabel }}</UiBadge>
          <UiButton variant="secondary" size="sm">Export CSV</UiButton>
        </div>
      </div>
      <div class="page-tabs">
        <UiTabs v-model="activeStatus" :tabs="statusTabs" />
      </div>
      <UiTable :columns="requestColumns" :rows="requestRows">
        <template #cell-status="{ row }">
          <UiBadge :tone="statusTone(row.status)">{{ row.status }}</UiBadge>
        </template>
        <template #cell-actions="{ row }">
          <div class="inline-stack">
            <UiButton variant="ghost" size="sm" @click="openReview(row)">Review</UiButton>
            <UiButton variant="danger" size="sm" @click="updateStatus(row.id, 'rejected')">Reject</UiButton>
          </div>
        </template>
      </UiTable>
    </section>

    <UiModal v-model="showReview" title="Review request">
      <div v-if="activeRequest" class="review">
        <div>
          <div class="review-title">{{ activeRequest.title }}</div>
          <div class="text-muted text-sm">Due {{ formatDate(activeRequest.dueAt) }}</div>
        </div>
        <UiTextarea label="Notes" v-model="reviewNotes" />
        <div class="inline-stack">
          <UiButton variant="secondary" @click="showReview = false">Cancel</UiButton>
          <UiButton variant="primary" @click="updateStatus(activeRequest.id, 'approved')">Approve</UiButton>
        </div>
      </div>
    </UiModal>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useFormsStore } from '../stores/forms'
import { useUiStore } from '../stores/ui'
import { formatDate } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiModal from '../components/ui/UiModal.vue'
import UiTextarea from '../components/ui/UiTextarea.vue'
import UiTabs from '../components/ui/UiTabs.vue'

const formsStore = useFormsStore()
const ui = useUiStore()
const showReview = ref(false)
const activeRequest = ref(null)
const reviewNotes = ref('')
const activeStatus = ref('all')

onMounted(() => {
  formsStore.load()
})

const requestColumns = [
  { key: 'title', label: 'Request', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'responses', label: 'Responses', sortable: true },
  { key: 'dueAt', label: 'Due date', sortable: true },
  { key: 'actions', label: 'Actions' },
]

const requestRows = computed(() =>
  formsStore.requests
    .filter((request) => (activeStatus.value === 'all' ? true : request.status === activeStatus.value))
    .filter((request) => {
      if (!ui.globalSearch) return true
      const query = ui.globalSearch.toLowerCase()
      return (
        request.title.toLowerCase().includes(query) ||
        request.status.toLowerCase().includes(query)
      )
    })
    .slice()
    .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt))
    .map((request) => ({
      id: request.id,
      title: request.title,
      status: request.status,
      responses: `${request.responses}/${request.recipients}`,
      dueAt: formatDate(request.dueAt),
    }))
)

const statusTone = (status) => {
  if (status === 'approved') return 'success'
  if (status === 'waiting') return 'warning'
  if (status === 'rejected') return 'danger'
  if (status === 'sent') return 'info'
  return 'default'
}

const openReview = (row) => {
  activeRequest.value = formsStore.requests.find((request) => request.id === row.id)
  showReview.value = true
}

const updateStatus = (id, status) => {
  formsStore.updateStatus(id, status)
  showReview.value = false
  reviewNotes.value = ''
}

const statusTabs = [
  { id: 'all', label: 'All' },
  { id: 'sent', label: 'Sent' },
  { id: 'waiting', label: 'Waiting' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'draft', label: 'Draft' },
]

const activeStatusLabel = computed(() => statusTabs.find((tab) => tab.id === activeStatus.value)?.label || 'All')

const subtitleText = computed(() => `Templates and active requests - View: ${activeStatusLabel.value}`)
</script>

<style scoped>
.section-title {
  margin: 0;
  font-size: var(--text-20);
}

.review {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.review-title {
  font-weight: 600;
  font-size: var(--text-20);
}
</style>


