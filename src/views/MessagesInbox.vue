<template>
  <div class="page">
    <UiPageHeader
      title="Messages Inbox"
      subtitle="Filters, segments, and team communication"
      :breadcrumbs="[{ label: 'Messages', to: '/messages/inbox' }]"
    >
      <template #actions>
        <UiButton variant="primary" @click="showCompose = true">Compose</UiButton>
      </template>
    </UiPageHeader>

    <UiFilterBar
      :search="search"
      search-placeholder="Search threads"
      :segments="segments"
      :active-segment="activeSegment"
      :filters="filters"
      @update:search="search = $event"
      @update:active-segment="activeSegment = $event"
      @update:filters="filters = $event"
    />

    <section class="inbox-layout" :class="{ 'inbox-layout--stacked': isMobile }">
      <div class="thread-list" :class="{ hidden: isMobile && showThreadView }">
        <button
          v-for="thread in filteredThreads"
          :key="thread.id"
          class="thread-item"
          :class="{ active: thread.id === messagesStore.activeThreadId }"
          @click="selectThread(thread.id)"
        >
          <div>
            <div class="thread-title">{{ thread.subject }}</div>
            <div class="thread-meta">{{ thread.participants.join(', ') }}</div>
          </div>
          <UiBadge v-if="thread.unreadCount" tone="warning">{{ thread.unreadCount }}</UiBadge>
        </button>
      </div>

      <div class="thread-view" :class="{ hidden: isMobile && !showThreadView }">
        <UiCard>
          <template #header>
            <div>
              <UiButton
                v-if="isMobile"
                variant="ghost"
                size="sm"
                class="back-button"
                @click="showThreadView = false"
              >
                Back to threads
              </UiButton>
              <div class="thread-title">{{ activeThread?.subject || 'Select a thread' }}</div>
              <div class="thread-meta">{{ activeThread?.participants?.join(', ') }}</div>
            </div>
            <UiButton variant="secondary" size="sm">Mark read</UiButton>
          </template>

          <div class="message-list">
            <div v-for="message in threadMessages" :key="message.id" class="message">
              <div class="message-header">
                <strong>{{ message.author }}</strong>
                <span class="text-muted text-xs">{{ formatDateTime(message.createdAt) }}</span>
              </div>
              <div class="message-body">{{ message.body }}</div>
            </div>
          </div>

          <template #footer>
            <div class="reply-box">
              <UiInput v-model="reply" placeholder="Reply to thread" />
              <UiButton variant="primary" size="sm" @click="sendReply">Send</UiButton>
            </div>
          </template>
        </UiCard>
      </div>
    </section>

    <UiModal v-model="showCompose" title="Compose message">
      <UiSelect label="Recipients" :options="recipientOptions" v-model="recipient" />
      <UiInput label="Subject" v-model="subject" />
      <UiTextarea label="Message" v-model="messageBody" />
      <template #footer>
        <UiButton variant="secondary" @click="showCompose = false">Cancel</UiButton>
        <UiButton variant="primary" @click="sendCompose">Send</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useMessagesStore } from '../stores/messages'
import { useTeamsStore } from '../stores/teams'
import { useUiStore } from '../stores/ui'
import { formatDateTime } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiFilterBar from '../components/ui/UiFilterBar.vue'
import UiBadge from '../components/ui/UiBadge.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiInput from '../components/ui/UiInput.vue'
import UiTextarea from '../components/ui/UiTextarea.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiModal from '../components/ui/UiModal.vue'

const messagesStore = useMessagesStore()
const teamsStore = useTeamsStore()
const ui = useUiStore()

const search = computed({
  get: () => ui.globalSearch,
  set: (value) => ui.setGlobalSearch(value),
})
const activeSegment = ref('all')
const showCompose = ref(false)
const reply = ref('')
const recipient = ref('all')
const subject = ref('')
const messageBody = ref('')
const filters = ref([])
const isMobile = ref(false)
const showThreadView = ref(false)
let mediaQuery
const onMediaChange = (event) => {
  isMobile.value = event.matches
  if (!event.matches) {
    showThreadView.value = true
  }
}

onMounted(async () => {
  await Promise.all([messagesStore.load(), teamsStore.load()])
  if (typeof window !== 'undefined') {
    mediaQuery = window.matchMedia('(max-width: 1000px)')
    isMobile.value = mediaQuery.matches
    mediaQuery.addEventListener('change', onMediaChange)
  }
  showThreadView.value = !isMobile.value
  filters.value = [
    {
      id: 'team',
      label: 'Team',
      value: 'all',
      options: [
        { label: 'All teams', value: 'all' },
        ...teamsStore.teams.map((team) => ({ label: team.name, value: team.id })),
      ],
    },
    {
      id: 'tag',
      label: 'Tag',
      value: 'all',
      options: [
        { label: 'All tags', value: 'all' },
        { label: 'Urgent', value: 'urgent' },
        { label: 'Logistics', value: 'logistics' },
        { label: 'Finance', value: 'finance' },
      ],
    },
  ]
})

onBeforeUnmount(() => {
  if (!mediaQuery) return
  mediaQuery.removeEventListener('change', onMediaChange)
})

const segments = [
  { id: 'all', label: 'All', count: 8 },
  { id: 'unread', label: 'Unread', count: 3 },
  { id: 'teams', label: 'Teams', count: 5 },
  { id: 'staff', label: 'Staff', count: 2 },
]


const filteredThreads = computed(() => {
  let items = [...messagesStore.threads]
  if (activeSegment.value === 'unread') {
    items = items.filter((thread) => thread.unreadCount > 0)
  }
  if (activeSegment.value === 'teams') {
    items = items.filter((thread) => Boolean(thread.teamId))
  }
  if (activeSegment.value === 'staff') {
    items = items.filter((thread) => thread.tags.includes('staff'))
  }
  const teamFilter = filters.value.find((filter) => filter.id === 'team')?.value
  if (teamFilter && teamFilter !== 'all') {
    items = items.filter((thread) => thread.teamId === teamFilter)
  }
  const tagFilter = filters.value.find((filter) => filter.id === 'tag')?.value
  if (tagFilter && tagFilter !== 'all') {
    items = items.filter((thread) => thread.tags.includes(tagFilter))
  }
  if (search.value) {
    const query = search.value.toLowerCase()
    items = items.filter((thread) => thread.subject.toLowerCase().includes(query))
  }
  return items
})

const activeThread = computed(() => messagesStore.activeThread)
const threadMessages = computed(() => messagesStore.threadMessages)

const sendReply = () => {
  if (!reply.value || !messagesStore.activeThreadId) return
  messagesStore.sendMessage({
    threadId: messagesStore.activeThreadId,
    author: 'You',
    body: reply.value,
  })
  reply.value = ''
}

const selectThread = (id) => {
  messagesStore.selectThread(id)
  if (isMobile.value) {
    showThreadView.value = true
  }
}

const recipientOptions = computed(() => [
  { label: 'All families', value: 'all' },
  ...teamsStore.teams.map((team) => ({ label: team.name, value: team.id })),
])

const sendCompose = () => {
  showCompose.value = false
  subject.value = ''
  messageBody.value = ''
  ui.pushToast({
    title: 'Message sent',
    message: 'Your update has been queued for delivery.',
    tone: 'success',
  })
}
</script>

<style scoped>
.inbox-layout {
  display: grid;
  grid-template-columns: minmax(260px, 1fr) minmax(0, 2fr);
  gap: var(--space-4);
}

.thread-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.thread-item {
  border: 1px solid var(--pm-border);
  background: white;
  border-radius: var(--radius-input);
  padding: var(--space-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
}

.thread-item.active {
  border-color: var(--pm-blue);
  box-shadow: var(--focus-ring);
}

.thread-title {
  font-weight: 600;
}

.thread-meta {
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-height: 360px;
  overflow-y: auto;
}

.message {
  background: rgba(8, 16, 48, 0.04);
  padding: var(--space-3);
  border-radius: var(--radius-input);
  transition: background 0.2s ease;
}

.message:hover {
  background: rgba(8, 16, 48, 0.07);
}

.message-header {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-12);
  color: var(--pm-muted);
  margin-bottom: var(--space-1);
}

.reply-box {
  display: flex;
  gap: var(--space-2);
  align-items: center;
  width: 100%;
}

.reply-box :deep(.ui-input) {
  flex: 1;
}

@media (max-width: 1000px) {
  .thread-view {
    position: relative;
  }

  .reply-box {
    position: sticky;
    bottom: 0;
    padding: var(--space-3);
    background: white;
    border-top: 1px solid var(--pm-border);
  }

  .message-list {
    max-height: calc(100vh - 320px);
  }
}

.back-button {
  padding-left: 0;
}

.hidden {
  display: none;
}

@media (max-width: 1000px) {
  .inbox-layout {
    grid-template-columns: 1fr;
  }
}
</style>

