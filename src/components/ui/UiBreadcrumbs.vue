<template>
  <nav class="ui-breadcrumbs" aria-label="Breadcrumb">
    <RouterLink v-for="(item, index) in items" :key="item.label" :to="item.to" class="crumb">
      {{ item.label }}
      <span v-if="index < items.length - 1" class="divider">/</span>
    </RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  items: { type: Array, default: () => [] },
})
</script>

<style scoped>
.ui-breadcrumbs {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.crumb {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

.divider {
  margin-left: var(--space-1);
}
</style>

