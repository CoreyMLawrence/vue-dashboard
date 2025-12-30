<template>
  <div class="app-root">
    <RouterView v-slot="{ Component, route }">
      <component :is="route.meta.layout === 'auth' ? AuthLayout : AppShell">
        <component :is="Component" />
      </component>
    </RouterView>
    <UiToast />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AppShell from './components/layout/AppShell.vue'
import AuthLayout from './components/layout/AuthLayout.vue'
import UiToast from './components/ui/UiToast.vue'
</script>

