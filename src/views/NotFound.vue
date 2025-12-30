<template>
  <div class="page">
    <UiCard>
      <template #header>Page not found</template>
      <div class="text-muted">This route doesn't exist yet.</div>
      <template #footer>
        <UiButton variant="primary" @click="$router.push('/login')">Back to login</UiButton>
      </template>
    </UiCard>
  </div>
</template>

<script setup>
import UiCard from '../components/ui/UiCard.vue'
import UiButton from '../components/ui/UiButton.vue'
</script>

