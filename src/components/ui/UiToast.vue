<template>
  <div class="ui-toast-stack" aria-live="polite">
    <div v-for="toast in ui.toasts" :key="toast.id" class="ui-toast" :class="`ui-toast--${toast.tone}`">
      <div>
        <div class="toast-title">{{ toast.title }}</div>
        <div class="toast-message">{{ toast.message }}</div>
      </div>
      <button class="toast-close" @click="ui.removeToast(toast.id)" aria-label="Dismiss toast">x</button>
    </div>
  </div>
</template>

<script setup>
import { useUiStore } from '../../stores/ui'

const ui = useUiStore()
</script>

<style scoped>
.ui-toast-stack {
  position: fixed;
  right: var(--space-4);
  bottom: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  z-index: 50;
}

.ui-toast {
  background: white;
  border-radius: var(--radius-card);
  border: 1px solid var(--pm-border);
  box-shadow: var(--shadow-md);
  padding: var(--space-3);
  min-width: 240px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  animation: toastIn 0.2s ease;
}

.toast-title {
  font-weight: 600;
}

.toast-message {
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.toast-close {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  color: var(--pm-slate);
}

.ui-toast--success {
  border-left: 4px solid var(--pm-green);
}

.ui-toast--warning {
  border-left: 4px solid var(--pm-warning);
}

.ui-toast--danger {
  border-left: 4px solid var(--pm-danger);
}

.ui-toast--info {
  border-left: 4px solid var(--pm-blue);
}

@keyframes toastIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>


