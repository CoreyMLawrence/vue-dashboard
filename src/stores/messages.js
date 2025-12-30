import { defineStore } from 'pinia'
import { api } from '../mocks/api'

export const useMessagesStore = defineStore('messages', {
  state: () => ({
    threads: [],
    messages: [],
    activeThreadId: null,
    loaded: false,
  }),
  getters: {
    activeThread: (state) => state.threads.find((thread) => thread.id === state.activeThreadId),
    threadMessages: (state) =>
      state.activeThreadId
        ? state.messages.filter((msg) => msg.threadId === state.activeThreadId)
        : [],
  },
  actions: {
    async load() {
      if (this.loaded) return
      const [threads, messages] = await Promise.all([api.getMessageThreads(), api.getMessages()])
      this.threads = threads
      this.messages = messages
      this.activeThreadId = threads[0]?.id || null
      this.loaded = true
    },
    selectThread(id) {
      this.activeThreadId = id
      const thread = this.threads.find((item) => item.id === id)
      if (thread) {
        thread.unreadCount = 0
      }
    },
    sendMessage({ threadId, author, body }) {
      const newMessage = {
        id: `msg-${Date.now()}`,
        threadId,
        author,
        body,
        createdAt: new Date().toISOString(),
      }
      this.messages.push(newMessage)
      const thread = this.threads.find((item) => item.id === threadId)
      if (thread) {
        thread.lastMessageAt = newMessage.createdAt
      }
    },
  },
})

