<template>
  <component :is="iconComponent" class="ui-icon" aria-hidden="true" />
</template>

<script setup>
import {
  LayoutDashboard,
  CalendarDays,
  Home,
  MessageSquare,
  FileText,
  Users,
  ClipboardList,
  CreditCard,
  CalendarClock,
  Settings,
  Sparkles,
  Circle,
} from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, default: 'default' },
})

const icons = {
  dashboard: LayoutDashboard,
  calendar: CalendarDays,
  home: Home,
  message: MessageSquare,
  forms: FileText,
  teams: Users,
  clipboard: ClipboardList,
  payments: CreditCard,
  schedule: CalendarClock,
  settings: Settings,
  spark: Sparkles,
  default: Circle,
}

const iconComponent = computed(() => icons[props.name] || icons.default)
</script>

<style scoped>
.ui-icon {
  width: 18px;
  height: 18px;
  color: currentColor;
  stroke-width: 1.8;
}
</style>

