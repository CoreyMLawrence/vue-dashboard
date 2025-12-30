<template>
  <label class="ui-switch">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="switch-track" aria-hidden="true">
      <span class="switch-thumb"></span>
    </span>
    <span class="switch-label"><slot />{{ label }}</span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.ui-switch {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
}

.ui-switch input {
  position: absolute;
  opacity: 0;
}

.switch-track {
  width: 38px;
  height: 20px;
  background: var(--pm-border);
  border-radius: var(--radius-pill);
  position: relative;
  transition: background 0.2s ease;
}

.switch-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.2s ease;
  box-shadow: var(--shadow-sm);
}

.ui-switch input:checked + .switch-track {
  background: var(--pm-green);
}

.ui-switch input:checked + .switch-track .switch-thumb {
  transform: translateX(18px);
}

.ui-switch input:focus-visible + .switch-track {
  box-shadow: var(--focus-ring);
}

.switch-label {
  font-size: var(--text-14);
  color: var(--pm-text);
}
</style>

