<template>
  <div class="ui-skeleton" :style="{ width, height }"></div>
</template>

<script setup>
defineProps({
  width: { type: String, default: '100%' },
  height: { type: String, default: '16px' },
})
</script>

<style scoped>
.ui-skeleton {
  background: linear-gradient(90deg, #f0f2f5 25%, #e2e6eb 37%, #f0f2f5 63%);
  background-size: 400% 100%;
  animation: shimmer 1.6s ease infinite;
  border-radius: var(--radius-input);
}

@keyframes shimmer {
  0% {
    background-position: 0% 0;
  }
  100% {
    background-position: -135% 0;
  }
}
</style>

