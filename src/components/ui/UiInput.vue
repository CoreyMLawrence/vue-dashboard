<template>
  <label class="ui-field">
    <span v-if="label" class="ui-field__label">{{ label }}</span>
    <input
      class="ui-input"
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      :aria-label="ariaLabel || label"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="hint" class="ui-field__hint">{{ hint }}</span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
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
  transition: border-color 0.2s ease;
}

.ui-input:focus {
  outline: none;
  border-color: var(--pm-blue);
  box-shadow: var(--focus-ring);
}

.ui-field__hint {
  font-size: var(--text-12);
  color: var(--pm-muted);
}
</style>

