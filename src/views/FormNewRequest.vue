<template>
  <div class="page">
    <UiPageHeader
      title="New form request"
      subtitle="Send a form request to a group with one workflow"
      :breadcrumbs="[
        { label: 'Forms', to: '/forms' },
        { label: 'New request', to: '/forms/new-request' },
      ]"
    >
      <template #actions>
        <UiButton variant="secondary" @click="$router.push('/forms')">Back to forms</UiButton>
      </template>
    </UiPageHeader>

    <section class="request-grid">
      <UiCard>
        <template #header>Request details</template>
        <div class="field-grid">
          <UiSelect label="Form type" :options="templateOptions" v-model="templateId" />
          <UiInput label="Due date" type="date" v-model="dueDate" />
          <UiInput label="Due time" type="time" v-model="dueTime" />
        </div>
        <UiTextarea label="Instructions" v-model="instructions" placeholder="Add context for families" />
      </UiCard>

      <UiCard>
        <template #header>Recipients</template>
        <div class="field-grid">
          <UiSelect label="Audience" :options="audienceOptions" v-model="audience" />
          <UiSelect label="Team" :options="teamOptions" v-model="teamId" />
        </div>
        <div class="inline-stack">
          <UiCheckbox v-model="includeParents">Include parent contacts</UiCheckbox>
          <UiCheckbox v-model="includePlayers">Include players</UiCheckbox>
        </div>
        <template #footer>
          <div class="text-xs text-muted">Preview recipients before sending.</div>
        </template>
      </UiCard>

      <UiCard>
        <template #header>Submit</template>
        <div class="submit-block">
          <div class="text-muted text-sm">{{ summaryText }}</div>
          <UiButton variant="primary" size="lg" @click="submit">Send request</UiButton>
        </div>
      </UiCard>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFormsStore } from '../stores/forms'
import { useTeamsStore } from '../stores/teams'
import { useUiStore } from '../stores/ui'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiInput from '../components/ui/UiInput.vue'
import UiTextarea from '../components/ui/UiTextarea.vue'
import UiCheckbox from '../components/ui/UiCheckbox.vue'
import UiButton from '../components/ui/UiButton.vue'

const router = useRouter()
const formsStore = useFormsStore()
const teamsStore = useTeamsStore()
const ui = useUiStore()

const templateId = ref('')
const dueDate = ref('')
const dueTime = ref('17:00')
const instructions = ref('Please complete this within 48 hours.')
const audience = ref('all')
const teamId = ref('all')
const includeParents = ref(true)
const includePlayers = ref(false)

onMounted(async () => {
  await Promise.all([formsStore.load(), teamsStore.load()])
  templateId.value = formsStore.templates[0]?.id || ''
  const today = new Date().toISOString().split('T')[0]
  dueDate.value = today
})

const templateOptions = computed(() =>
  formsStore.templates.map((template) => ({ label: template.name, value: template.id }))
)

const audienceOptions = [
  { label: 'All families', value: 'all' },
  { label: 'Team-specific', value: 'team' },
  { label: 'Coaches only', value: 'coaches' },
]

const teamOptions = computed(() => [
  { label: 'All teams', value: 'all' },
  ...teamsStore.teams.map((team) => ({ label: team.name, value: team.id })),
])

const summaryText = computed(() => {
  const template = formsStore.templates.find((item) => item.id === templateId.value)
  const team = teamsStore.teams.find((item) => item.id === teamId.value)
  return `Sending ${template?.name || 'form'} to ${team?.name || 'all teams'} by ${dueDate.value || 'selected date'} at ${dueTime.value}.`
})

const submit = () => {
  formsStore.createRequest({
    templateId: templateId.value,
    title: formsStore.templates.find((item) => item.id === templateId.value)?.name || 'New request',
    dueAt: new Date(`${dueDate.value}T${dueTime.value}`).toISOString(),
    recipients: teamId.value === 'all' ? 30 : 10,
  })
  ui.pushToast({
    title: 'Request sent',
    message: 'Your form request is now in the Requests list.',
    tone: 'success',
  })
  router.push('/forms')
}
</script>

<style scoped>
.request-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-4);
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: var(--space-3);
}

.submit-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
</style>

