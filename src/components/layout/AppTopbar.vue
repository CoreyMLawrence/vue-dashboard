<template>
  <header class="app-topbar">
    <div class="topbar-left">
      <button class="icon-button" @click="$emit('toggle-nav')" aria-label="Open navigation">
        <span class="icon-bars"></span>
      </button>
      <div class="org-switcher">
        <UiSelect
          :model-value="orgStore.currentOrgId"
          :options="orgOptions"
          aria-label="Organization switcher"
          @update:model-value="orgStore.setOrg"
        />
      </div>
    </div>

    <div class="topbar-center">
      <div class="search-pill" role="search">
        <Search class="search-icon" aria-hidden="true" />
        <input
          class="search-input"
          type="search"
          placeholder="Search teams, families, events"
          aria-label="Global search"
          v-model="search"
        />
      </div>
    </div>

    <div class="topbar-right">
      <UiButton variant="ghost" size="sm">Help</UiButton>
      <UiButton variant="ghost" size="sm" @click="switchRole">Switch role</UiButton>
      <div class="user-chip">
        <UiAvatar :name="auth.user?.name" />
        <div>
          <div class="user-name">{{ auth.user?.name }}</div>
          <div class="user-role">{{ roleLabel }}</div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useOrgStore } from '../../stores/org'
import { useUiStore } from '../../stores/ui'
import { roles } from '../../constants/roles'
import { Search } from 'lucide-vue-next'
import UiSelect from '../ui/UiSelect.vue'
import UiButton from '../ui/UiButton.vue'
import UiAvatar from '../ui/UiAvatar.vue'

const auth = useAuthStore()
const orgStore = useOrgStore()
const router = useRouter()
const ui = useUiStore()

const search = computed({
  get: () => ui.globalSearch,
  set: (value) => ui.setGlobalSearch(value),
})

onMounted(() => {
  orgStore.load()
})

const roleLabel = computed(() => roles.find((role) => role.id === auth.role)?.label || auth.role)

const orgOptions = computed(() =>
  orgStore.organizations.map((org) => ({
    label: org.name,
    value: org.id,
  }))
)

const switchRole = () => {
  router.push('/login')
}
</script>

<style scoped>
.app-topbar {
  background: var(--pm-card);
  border-bottom: 1px solid var(--pm-border);
  display: grid;
  grid-template-columns: minmax(200px, 280px) 1fr minmax(220px, 300px);
  gap: var(--space-4);
  align-items: center;
  padding: var(--space-3) var(--space-5);
  position: sticky;
  top: 0;
  z-index: 5;
}

.topbar-left,
.topbar-center,
.topbar-right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.topbar-center {
  justify-content: center;
}

.topbar-right {
  justify-content: flex-end;
}

.icon-button {
  background: transparent;
  border: 1px solid var(--pm-border);
  border-radius: 10px;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--pm-slate);
}

.icon-button:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.icon-bars {
  width: 18px;
  height: 12px;
  border-top: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  position: relative;
}

.icon-bars::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  border-top: 2px solid currentColor;
}

.user-chip {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding-left: var(--space-3);
  border-left: 1px solid var(--pm-border);
}

.user-name {
  font-weight: 600;
}

.user-role {
  font-size: var(--text-12);
  color: var(--pm-muted);
}

.search-pill {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: min(560px, 100%);
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--pm-border);
  background: #fff;
  box-shadow: 0 10px 18px rgba(8, 16, 48, 0.06);
}

.search-pill:focus-within {
  border-color: var(--pm-blue);
  box-shadow: var(--focus-ring);
}

.search-input {
  border: none;
  outline: none;
  background: transparent;
  font-size: var(--text-14);
  flex: 1;
  color: var(--pm-text);
}

.search-icon {
  width: 18px;
  height: 18px;
  color: var(--pm-slate);
}

.org-switcher {
  display: none;
}

@media (max-width: 1100px) {
  .app-topbar {
    grid-template-columns: 1fr;
    justify-items: stretch;
  }

  .topbar-center {
    justify-content: flex-start;
  }

  .topbar-right {
    justify-content: flex-start;
  }
}

@media (max-width: 900px) {
  .app-topbar {
    padding: var(--space-3) var(--space-4);
  }

  .org-switcher {
    display: block;
    width: 100%;
  }
}
</style>

