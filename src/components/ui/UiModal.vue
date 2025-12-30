<template>
  <Teleport to="body">
    <div v-if="modelValue" class="ui-modal">
      <div class="ui-modal__backdrop" @click="close"></div>
      <div class="ui-modal__panel" tabindex="-1" role="dialog" aria-modal="true" :aria-label="title">
        <header class="ui-modal__header">
          <h3>{{ title }}</h3>
          <button class="icon-button" @click="close" aria-label="Close modal">x</button>
        </header>
        <div class="ui-modal__body">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="ui-modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])

const close = () => emit('update:modelValue', false)
</script>

<style scoped>
.ui-modal {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 30;
}

.ui-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 16, 48, 0.45);
  animation: fadeIn 0.2s ease;
}

.ui-modal__panel {
  position: relative;
  z-index: 1;
  width: min(560px, 92vw);
  background: white;
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-md);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  animation: modalIn 0.2s ease;
}

.ui-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.ui-modal__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.ui-modal__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
}

.icon-button {
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
  color: var(--pm-slate);
}

.icon-button:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modalIn {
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


