<template>
  <div class="page">
    <UiPageHeader
      title="Payments Overview"
      subtitle="Invoices, payments, and outstanding balances"
      :breadcrumbs="[{ label: 'Payments', to: '/payments' }]"
    >
      <template #actions>
        <UiButton variant="primary">Collect payment</UiButton>
      </template>
    </UiPageHeader>

    <section class="card-grid">
      <UiCard>
        <template #header>Total outstanding</template>
        <div class="metric">{{ outstandingTotal }}</div>
        <div class="text-muted text-sm">Across open invoices</div>
      </UiCard>
      <UiCard>
        <template #header>Overdue invoices</template>
        <div class="metric">{{ overdueCount }}</div>
        <div class="text-muted text-sm">Needs follow-up</div>
      </UiCard>
      <UiCard>
        <template #header>Payments received</template>
        <div class="metric">{{ paymentsTotal }}</div>
        <div class="text-muted text-sm">Last 30 days</div>
      </UiCard>
    </section>

    <section class="page-section">
      <div class="split">
        <h2 class="section-title">Overdue invoices</h2>
        <UiBadge tone="danger">{{ overdueCount }} overdue</UiBadge>
      </div>
      <UiTable :columns="columns" :rows="overdueRows">
        <template #cell-status="{ row }">
          <UiBadge tone="danger">{{ row.status }}</UiBadge>
        </template>
        <template #cell-actions>
          <UiButton variant="primary" size="sm">Pay</UiButton>
        </template>
        <template #empty>All caught up on overdue invoices.</template>
      </UiTable>
    </section>

    <section class="page-section">
      <div class="split">
        <h2 class="section-title">Invoices</h2>
        <UiButton variant="secondary" size="sm">Export</UiButton>
      </div>
      <UiTable :columns="columns" :rows="rows">
        <template #cell-status="{ row }">
          <UiBadge :tone="statusTone(row.status)">{{ row.status }}</UiBadge>
        </template>
        <template #cell-actions>
          <UiButton variant="primary" size="sm">Pay</UiButton>
        </template>
      </UiTable>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useBillingStore } from '../stores/billing'
import { useUiStore } from '../stores/ui'
import { formatCurrency, formatDate } from '../utils/format'
import UiPageHeader from '../components/ui/UiPageHeader.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiCard from '../components/ui/UiCard.vue'
import UiTable from '../components/ui/UiTable.vue'
import UiBadge from '../components/ui/UiBadge.vue'

const billingStore = useBillingStore()
const ui = useUiStore()

onMounted(() => {
  billingStore.load()
})

const outstandingTotal = computed(() =>
  formatCurrency(billingStore.openInvoices.reduce((sum, inv) => sum + inv.amount, 0))
)

const overdueCount = computed(() => billingStore.overdueInvoices.length)

const paymentsTotal = computed(() =>
  formatCurrency(billingStore.payments.reduce((sum, payment) => sum + payment.amount, 0))
)

const columns = [
  { key: 'invoice', label: 'Invoice', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'dueAt', label: 'Due date', sortable: true },
  { key: 'actions', label: 'Actions' },
]

const rows = computed(() =>
  billingStore.invoices
    .filter((invoice) => {
      if (!ui.globalSearch) return true
      const query = ui.globalSearch.toLowerCase()
      return `${invoice.id} ${invoice.status}`.toLowerCase().includes(query)
    })
    .map((invoice) => ({
      id: invoice.id,
      invoice: invoice.id.toUpperCase(),
      amount: formatCurrency(invoice.amount),
      status: invoice.status,
      dueAt: formatDate(invoice.dueAt),
    }))
)

const overdueRows = computed(() =>
  billingStore.invoices
    .filter((invoice) => invoice.status === 'overdue')
    .filter((invoice) => {
      if (!ui.globalSearch) return true
      const query = ui.globalSearch.toLowerCase()
      return `${invoice.id} ${invoice.status}`.toLowerCase().includes(query)
    })
    .map((invoice) => ({
      id: invoice.id,
      invoice: invoice.id.toUpperCase(),
      amount: formatCurrency(invoice.amount),
      status: invoice.status,
      dueAt: formatDate(invoice.dueAt),
    }))
)

const statusTone = (status) => {
  if (status === 'paid') return 'success'
  if (status === 'overdue') return 'danger'
  return 'warning'
}
</script>

<style scoped>
.section-title {
  margin: 0;
  font-size: var(--text-20);
}

.metric {
  font-size: var(--text-24);
  font-weight: 700;
}
</style>

