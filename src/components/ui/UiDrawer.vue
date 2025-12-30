<template>
  <Teleport to="body">
    <div v-if="modelValue" class="ui-drawer">
      <div class="ui-drawer__backdrop" @click="close"></div>
      <div
        class="ui-drawer__panel"
        :class="`ui-drawer__panel--${side}`"
        tabindex="-1"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <header class="ui-drawer__header">
          <h3>{{ title }}</h3>
          <button class="icon-button" @click="close" aria-label="Close drawer">x</button>
        </header>
        <div class="ui-drawer__body">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="ui-drawer__footer">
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
  side: { type: String, default: 'right' },
})

const emit = defineEmits(['update:modelValue'])

const close = () => emit('update:modelValue', false)
</script>

<style scoped>
.ui-drawer {
  position: fixed;
  inset: 0;
  z-index: 40;
}

.ui-drawer__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 16, 48, 0.35);
  animation: fadeIn 0.2s ease;
}

.ui-drawer__panel {
  position: absolute;
  top: 0;
  width: min(420px, 92vw);
  height: 100%;
  background: white;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
}

.ui-drawer__panel--right {
  right: 0;
  animation: drawerInRight 0.2s ease;
}

.ui-drawer__panel--left {
  left: 0;
  animation: drawerInLeft 0.2s ease;
}

.ui-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ui-drawer__body {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.ui-drawer__footer {
  display: flex;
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

@keyframes drawerInRight {
  from {
    opacity: 0;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes drawerInLeft {
  from {
    opacity: 0;
    transform: translateX(-12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>


