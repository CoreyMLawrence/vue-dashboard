<template>
  <div class="ui-page-header">
    <div>
      <UiBreadcrumbs v-if="breadcrumbs.length" :items="breadcrumbs" />
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </div>
    <div class="actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
import UiBreadcrumbs from './UiBreadcrumbs.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  breadcrumbs: { type: Array, default: () => [] },
})
</script>

<style scoped>
.ui-page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.ui-page-header h1 {
  margin: 0;
  font-size: var(--text-24);
}

.subtitle {
  margin: var(--space-2) 0 0;
  color: var(--pm-muted);
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

@media (max-width: 700px) {
  .ui-page-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

