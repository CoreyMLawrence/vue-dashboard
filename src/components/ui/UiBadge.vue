<template>
  <span class="ui-badge" :class="`ui-badge--${tone}`">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  tone: { type: String, default: 'default' },
})
</script>

<style scoped>
.ui-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  font-size: var(--text-12);
  font-weight: 600;
  background: rgba(88, 112, 136, 0.15);
  color: var(--pm-slate);
}

.ui-badge--success {
  background: rgba(0, 192, 16, 0.15);
  color: var(--pm-green);
}

.ui-badge--warning {
  background: rgba(240, 160, 88, 0.2);
  color: #b46920;
}

.ui-badge--danger {
  background: rgba(232, 0, 24, 0.12);
  color: var(--pm-danger);
}

.ui-badge--info {
  background: rgba(48, 72, 200, 0.15);
  color: var(--pm-blue);
}
</style>

