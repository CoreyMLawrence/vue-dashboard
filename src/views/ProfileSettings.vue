<template>
  <div class="page">
    <UiPageHeader
      title="Profile Settings"
      subtitle="Manage your contact information and preferences"
      :breadcrumbs="[{ label: 'Settings', to: '/settings/profile' }]"
    >
      <template #actions>
        <UiButton variant="primary">Save changes</UiButton>
      </template>
    </UiPageHeader>

    <UiCard>
      <template #header>Profile</template>
      <div class="form-grid">
        <UiInput label="Full name" v-model="name" />
        <UiInput label="Email" type="email" v-model="email" />
        <UiInput label="Phone" v-model="phone" />
        <UiSelect label="Notification preference" :options="notificationOptions" v-model="notifications" />
        <UiSwitch v-model="smsAlerts">Enable SMS alerts</UiSwitch>
      </div>
    </UiCard>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiInput from '../components/ui/UiInput.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiSwitch from '../components/ui/UiSwitch.vue'

const name = ref('Avery Parker')
const email = ref('avery.parker@summityouth.org')
const phone = ref('555-401-2019')
const notifications = ref('email')
const smsAlerts = ref(true)

const notificationOptions = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push' },
]
</script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-3);
  align-items: center;
}
</style>

