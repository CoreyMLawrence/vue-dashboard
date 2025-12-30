<template>
  <aside
    class="app-sidebar"
    :class="{ 'app-sidebar--mobile': isMobile, 'app-sidebar--collapsed': collapsed }"
  >
    <div class="sidebar-header">
      <div class="org-text">
        <div class="org-name">Summit Youth Athletics</div>
        <div class="org-meta">Youth Sports OS</div>
        <UiSelect
          v-if="!collapsed"
          class="org-select"
          :model-value="orgStore.currentOrgId"
          :options="orgOptions"
          aria-label="Organization switcher"
          @update:model-value="orgStore.setOrg"
        />
      </div>
    </div>

    <nav class="sidebar-nav" aria-label="Primary">
      <div v-for="section in filteredSections" :key="section.label" class="sidebar-section">
        <div class="section-label">{{ section.label }}</div>
        <RouterLink
          v-for="item in section.items"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: route.path.startsWith(item.to) }"
          :title="collapsed ? item.label : ''"
          @click="$emit('navigate')"
        >
          <UiIcon :name="item.icon" />
          <span class="nav-label">{{ item.label }}</span>
        </RouterLink>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div class="role-pill">{{ roleLabel }}</div>
      <div class="text-xs text-muted">{{ user?.email }}</div>
      <div class="sidebar-brand" :class="{ 'sidebar-brand--collapsed': collapsed }">
        <div class="logo-badge">PM</div>
        <div class="brand-text">PlayMetrics inspired</div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { navSections } from '../../constants/navigation'
import { roles } from '../../constants/roles'
import { useAuthStore } from '../../stores/auth'
import { useOrgStore } from '../../stores/org'
import UiIcon from '../ui/UiIcon.vue'
import UiSelect from '../ui/UiSelect.vue'

defineProps({
  isMobile: { type: Boolean, default: false },
  collapsed: { type: Boolean, default: false },
})

defineEmits(['navigate'])

const route = useRoute()
const auth = useAuthStore()
const orgStore = useOrgStore()

onMounted(() => {
  orgStore.load()
})

const roleLabel = computed(() => roles.find((role) => role.id === auth.role)?.label || auth.role)

const filteredSections = computed(() =>
  navSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.roles.includes(auth.role)),
    }))
    .filter((section) => section.items.length > 0)
)

const user = computed(() => auth.user)

const orgOptions = computed(() =>
  orgStore.organizations.map((org) => ({
    label: org.name,
    value: org.id,
  }))
)
</script>

<style scoped>
.app-sidebar {
  background: var(--pm-navy);
  color: #f2f4ff;
  padding: var(--space-5) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  min-height: 100vh;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.35) transparent;
  transition: padding 0.25s ease;
}

.app-sidebar::-webkit-scrollbar {
  width: 6px;
}

.app-sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.app-sidebar::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}

.app-sidebar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.6);
}

.app-sidebar--mobile {
  min-height: auto;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-bottom: var(--space-3);
}

.logo-badge {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(48, 72, 200, 0.25);
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: 0.04em;
  flex-shrink: 0;
}

.org-name {
  font-size: var(--text-16);
  font-weight: 600;
}

.org-meta {
  font-size: var(--text-12);
  color: rgba(255, 255, 255, 0.6);
}

.org-select :deep(.ui-input) {
  margin-top: var(--space-2);
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.2);
}

.org-select :deep(.ui-input:focus) {
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.15);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding-top: var(--space-2);
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.section-label {
  font-size: var(--text-12);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.55);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 10px var(--space-3);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.8);
  transition: background 0.2s ease, color 0.2s ease, padding 0.25s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.nav-link.active {
  background: rgba(48, 72, 200, 0.35);
  color: #fff;
}

.sidebar-footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  font-size: var(--text-12);
  padding-top: var(--space-4);
  padding-bottom: var(--space-3);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-brand {
  margin-top: var(--space-3);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: rgba(255, 255, 255, 0.6);
  padding-top: var(--space-2);
}

.sidebar-brand--collapsed {
  justify-content: center;
  width: 100%;
}

.sidebar-brand--collapsed .brand-text {
  display: none;
}

.brand-text {
  font-size: var(--text-12);
}

.app-sidebar--collapsed {
  padding: var(--space-5) var(--space-2);
  align-items: center;
}

.app-sidebar--collapsed .org-text,
.app-sidebar--collapsed .section-label,
.app-sidebar--collapsed .sidebar-footer .text-muted {
  display: none;
}

.app-sidebar--collapsed .sidebar-header {
  justify-content: center;
}

.app-sidebar--collapsed .nav-link {
  justify-content: center;
  padding: var(--space-2);
}

.nav-label {
  white-space: nowrap;
}

.app-sidebar--collapsed .nav-label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.role-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: rgba(0, 192, 16, 0.2);
  color: #e6ffe9;
  font-weight: 600;
  width: fit-content;
}
</style>

