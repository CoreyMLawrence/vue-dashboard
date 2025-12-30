<template>
  <div class="app-shell" :class="{ 'app-shell--collapsed': ui.navCollapsed && !isMobile }">
    <AppSidebar class="sidebar-desktop" :collapsed="ui.navCollapsed" />
    <UiDrawer v-model="mobileNavOpen" title="Navigation" side="left">
      <AppSidebar is-mobile @navigate="mobileNavOpen = false" />
    </UiDrawer>

    <div class="app-main">
      <AppTopbar @toggle-nav="handleToggleNav" />
      <main class="app-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'
import UiDrawer from '../ui/UiDrawer.vue'
import { useUiStore } from '../../stores/ui'

const mobileNavOpen = ref(false)
const isMobile = ref(false)
const ui = useUiStore()
const route = useRoute()

let mediaQuery

const updateBreakpoint = () => {
  if (typeof window === 'undefined') return
  isMobile.value = window.matchMedia('(max-width: 900px)').matches
}

const handleToggleNav = () => {
  if (isMobile.value) {
    mobileNavOpen.value = true
    return
  }
  ui.toggleNavCollapsed()
}

onMounted(() => {
  updateBreakpoint()
  mediaQuery = window.matchMedia('(max-width: 900px)')
  mediaQuery.addEventListener('change', updateBreakpoint)
})

onBeforeUnmount(() => {
  if (!mediaQuery) return
  mediaQuery.removeEventListener('change', updateBreakpoint)
})

watch(
  () => route.path,
  () => {
    ui.setGlobalSearch('')
    mobileNavOpen.value = false
  }
)
</script>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
  transition: grid-template-columns 0.25s ease;
  will-change: grid-template-columns;
}

.app-shell--collapsed {
  grid-template-columns: 80px 1fr;
}

.app-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-content {
  flex: 1;
}

.sidebar-desktop {
  display: block;
}

@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar-desktop {
    display: none;
  }
}
</style>

