<template>
  <div class="ui-empty">
    <div class="ui-empty__icon"><slot name="icon">?</slot></div>
    <div class="ui-empty__title">{{ title }}</div>
    <div class="ui-empty__text">{{ description }}</div>
    <div class="ui-empty__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'Nothing here yet' },
  description: { type: String, default: '' },
})
</script>

<style scoped>
.ui-empty {
  text-align: center;
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  align-items: center;
  color: var(--pm-muted);
}

.ui-empty__icon {
  font-size: 32px;
}

.ui-empty__title {
  color: var(--pm-text);
  font-weight: 600;
}

.ui-empty__actions {
  margin-top: var(--space-2);
}
</style>

