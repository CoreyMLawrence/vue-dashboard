<template>
  <UiCard class="login-card">
    <template #header>
      <div>
        <div class="text-sm text-muted">PlayMetrics-inspired</div>
        <div class="login-title">Youth Sports Org OS</div>
      </div>
      <UiBadge tone="info">Sandbox</UiBadge>
    </template>

    <div class="login-body">
      <p class="text-muted">
        Choose a role to explore tailored dashboards and workflows. This is a mock experience with preloaded data.
      </p>
      <UiSelect label="Role" :options="roleOptions" v-model="selectedRole" />
      <UiInput label="Workspace" v-model="workspace" placeholder="Summit Youth Athletics" />
      <UiButton variant="primary" size="lg" @click="enter">
        Enter Workspace
      </UiButton>
    </div>

    <template #footer>
      <div class="text-xs">Switch roles anytime from the login page.</div>
    </template>
  </UiCard>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { roles, roleHomes } from '../constants/roles'
import UiCard from '../components/ui/UiCard.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiInput from '../components/ui/UiInput.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiBadge from '../components/ui/UiBadge.vue'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const selectedRole = ref(auth.role)
const workspace = ref('Summit Youth Athletics')

const roleOptions = computed(() => roles.map((role) => ({ label: role.label, value: role.id })))

const enter = () => {
  auth.loginAs(selectedRole.value)
  const redirect = route.query.redirect
  if (redirect) {
    router.push(redirect)
  } else {
    router.push({ name: roleHomes[selectedRole.value] })
  }
}
</script>

<style scoped>
.login-card {
  padding: var(--space-5);
}

.login-title {
  font-size: var(--text-24);
  font-weight: 600;
}

.login-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
</style>

