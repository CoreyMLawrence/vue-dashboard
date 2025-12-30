<template>
  <div class="ui-avatar" :style="avatarStyle">
    <img v-if="src" :src="src" alt="" />
    <span v-else>{{ initials }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, default: '' },
  src: { type: String, default: '' },
  size: { type: Number, default: 32 },
})

const initials = computed(() => {
  if (!props.name) return 'U'
  const parts = props.name.split(' ')
  return parts.map((part) => part[0]).slice(0, 2).join('').toUpperCase()
})

const avatarStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
}))
</script>

<style scoped>
.ui-avatar {
  border-radius: 50%;
  background: rgba(48, 72, 200, 0.15);
  color: var(--pm-blue);
  display: grid;
  place-items: center;
  font-weight: 600;
  font-size: 12px;
  overflow: hidden;
}

.ui-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>

