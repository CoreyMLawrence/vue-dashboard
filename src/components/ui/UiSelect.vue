<template>
  <label class="ui-field">
    <span v-if="label" class="ui-field__label">{{ label }}</span>
    <select
      class="ui-input"
      :value="modelValue"
      :aria-label="ariaLabel || label"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <span v-if="hint" class="ui-field__hint">{{ hint }}</span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  hint: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.ui-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: var(--text-12);
  color: var(--pm-slate);
}

.ui-input {
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-input);
  padding: 10px 12px;
  font-size: var(--text-14);
  color: var(--pm-text);
  background: white;
}

.ui-input:focus {
  outline: none;
  border-color: var(--pm-blue);
  box-shadow: var(--focus-ring);
}
</style>

