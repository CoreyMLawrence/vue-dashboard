<template>
  <button
    class="ui-button"
    :class="[`ui-button--${variant}`, `ui-button--${size}`]"
    :type="type"
    :disabled="disabled"
  >
    <span v-if="$slots.icon" class="ui-button__icon">
      <slot name="icon" />
    </span>
    <span class="ui-button__label"><slot /></span>
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})
</script>

<style scoped>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-input);
  border: 1px solid transparent;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
}

.ui-button:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.ui-button--primary {
  background: var(--pm-blue);
  color: white;
  border-color: var(--pm-blue);
}

.ui-button--primary:hover {
  filter: brightness(1.05);
}

.ui-button--secondary {
  background: white;
  color: var(--pm-blue);
  border-color: var(--pm-border);
}

.ui-button--secondary:hover {
  border-color: var(--pm-blue);
}

.ui-button--ghost {
  background: transparent;
  color: var(--pm-slate);
  border-color: transparent;
}

.ui-button--ghost:hover {
  background: rgba(8, 16, 48, 0.06);
}

.ui-button--danger {
  background: var(--pm-danger);
  color: white;
  border-color: var(--pm-danger);
}

.ui-button--danger:hover {
  filter: brightness(1.05);
}

.ui-button--sm {
  padding: 6px 12px;
  font-size: var(--text-12);
}

.ui-button--md {
  padding: 8px 16px;
  font-size: var(--text-14);
}

.ui-button--lg {
  padding: 12px 20px;
  font-size: var(--text-16);
}

.ui-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ui-button:active:not(:disabled) {
  transform: translateY(1px);
}
</style>

