<template>
  <label class="ui-checkbox">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="checkbox-box"></span>
    <span class="checkbox-label"><slot />{{ label }}</span>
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
.ui-checkbox {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--text-14);
}

.ui-checkbox input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox-box {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--pm-border);
  background: white;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.ui-checkbox input:checked + .checkbox-box {
  background: var(--pm-blue);
  border-color: var(--pm-blue);
}

.ui-checkbox input:checked + .checkbox-box::after {
  content: '';
  width: 6px;
  height: 10px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg);
}

.ui-checkbox input:focus-visible + .checkbox-box {
  box-shadow: var(--focus-ring);
}
</style>

