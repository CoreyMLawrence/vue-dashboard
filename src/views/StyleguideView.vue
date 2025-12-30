<template>
  <div class="page">
    <UiPageHeader
      title="Styleguide"
      subtitle="Design system inventory"
      :breadcrumbs="[{ label: 'Styleguide', to: '/styleguide' }]"
    />

    <section class="page-section">
      <h2 class="section-title">Buttons</h2>
      <div class="inline-stack">
        <UiButton variant="primary">Primary</UiButton>
        <UiButton variant="secondary">Secondary</UiButton>
        <UiButton variant="ghost">Ghost</UiButton>
        <UiButton variant="danger">Danger</UiButton>
      </div>
    </section>

    <section class="page-section">
      <h2 class="section-title">Badges</h2>
      <div class="inline-stack">
        <UiBadge>Default</UiBadge>
        <UiBadge tone="info">Info</UiBadge>
        <UiBadge tone="success">Success</UiBadge>
        <UiBadge tone="warning">Warning</UiBadge>
        <UiBadge tone="danger">Danger</UiBadge>
      </div>
    </section>

    <section class="page-section">
      <h2 class="section-title">Inputs</h2>
      <div class="field-grid">
        <UiInput label="Text input" placeholder="Team name" />
        <UiSelect label="Select" :options="selectOptions" />
        <UiTextarea label="Textarea" placeholder="Notes" />
        <UiCheckbox>Checkbox option</UiCheckbox>
        <UiSwitch>Switch toggle</UiSwitch>
      </div>
    </section>

    <section class="page-section">
      <h2 class="section-title">Cards & Table</h2>
      <div class="card-grid">
        <UiCard>
          <template #header>Card title</template>
          <div class="text-muted">Body content with supporting text.</div>
          <template #footer>
            <UiButton variant="secondary" size="sm">Action</UiButton>
          </template>
        </UiCard>
        <UiCard>
          <template #header>Analytics</template>
          <div class="metric">84%</div>
          <div class="text-muted text-sm">Completion rate</div>
        </UiCard>
      </div>
      <UiTable :columns="tableColumns" :rows="tableRows" />
    </section>

    <section class="page-section">
      <h2 class="section-title">Tabs & Overlays</h2>
      <UiTabs v-model="activeTab" :tabs="tabs" />
      <div class="inline-stack">
        <UiButton variant="secondary" @click="showModal = true">Open modal</UiButton>
        <UiButton variant="secondary" @click="showDrawer = true">Open drawer</UiButton>
      </div>
    </section>

    <section class="page-section">
      <h2 class="section-title">Empty & Skeleton</h2>
      <UiEmptyState title="No tasks" description="Create a task to see activity." />
      <UiSkeleton width="100%" height="20px" />
    </section>

    <UiModal v-model="showModal" title="Modal preview">
      <p class="text-muted">Use modals for focused actions and confirmations.</p>
      <template #footer>
        <UiButton variant="secondary" @click="showModal = false">Close</UiButton>
      </template>
    </UiModal>

    <UiDrawer v-model="showDrawer" title="Drawer preview">
      <p class="text-muted">Drawers are ideal for quick detail views.</p>
    </UiDrawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiInput from '../components/ui/UiInput.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiTextarea from '../components/ui/UiTextarea.vue'
import UiCheckbox from '../components/ui/UiCheckbox.vue'
import UiSwitch from '../components/ui/UiSwitch.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiTabs from '../components/ui/UiTabs.vue'
import UiModal from '../components/ui/UiModal.vue'
import UiDrawer from '../components/ui/UiDrawer.vue'
import UiEmptyState from '../components/ui/UiEmptyState.vue'
import UiSkeleton from '../components/ui/UiSkeleton.vue'

const activeTab = ref('overview')
const showModal = ref(false)
const showDrawer = ref(false)

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'progress', label: 'Progress' },
  { id: 'notes', label: 'Notes' },
]

const selectOptions = [
  { label: 'Option one', value: 'one' },
  { label: 'Option two', value: 'two' },
]

const tableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status' },
  { key: 'owner', label: 'Owner' },
]

const tableRows = [
  { id: '1', name: 'Equipment Audit', status: 'In progress', owner: 'Jordan Wells' },
  { id: '2', name: 'Travel Forms', status: 'Sent', owner: 'Avery Parker' },
]
</script>

<style scoped>
.section-title {
  margin: 0;
  font-size: var(--text-20);
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-3);
  align-items: center;
}

.metric {
  font-size: var(--text-24);
  font-weight: 700;
}
</style>

