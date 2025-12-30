<template>
  <div class="ui-table">
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th v-for="column in columns" :key="column.key" :style="columnStyle(column)">
              <button
                v-if="column.sortable"
                class="sort-button"
                @click="toggleSort(column.key)"
                :aria-sort="ariaSort(column.key)"
              >
                {{ column.label }}
                <span class="sort-indicator" :class="sortKey === column.key ? sortDir : ''"></span>
              </button>
              <span v-else>{{ column.label }}</span>
            </th>
          </tr>
        </thead>
        <tbody v-if="sortedRows.length">
          <tr v-for="row in sortedRows" :key="rowKeyValue(row)" @click="$emit('row-click', row)">
            <td v-for="column in columns" :key="column.key">
              <slot :name="`cell-${column.key}`" :row="row">
                {{ row[column.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td :colspan="columns.length" class="empty-state">
              <slot name="empty">{{ emptyMessage }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, default: () => [] },
  rowKey: { type: [String, Function], default: 'id' },
  emptyMessage: { type: String, default: 'No results yet.' },
})

defineEmits(['row-click'])

const sortKey = ref('')
const sortDir = ref('asc')

const rowKeyValue = (row) => {
  if (typeof props.rowKey === 'function') return props.rowKey(row)
  return row[props.rowKey]
}

const sortedRows = computed(() => {
  if (!sortKey.value) return props.rows
  const sorted = [...props.rows]
  sorted.sort((a, b) => {
    const aVal = a[sortKey.value]
    const bVal = b[sortKey.value]
    if (aVal == null) return 1
    if (bVal == null) return -1
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return aVal - bVal
    }
    return String(aVal).localeCompare(String(bVal))
  })
  if (sortDir.value === 'desc') sorted.reverse()
  return sorted
})

const toggleSort = (key) => {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = 'asc'
  }
}

const ariaSort = (key) => {
  if (sortKey.value !== key) return 'none'
  return sortDir.value === 'asc' ? 'ascending' : 'descending'
}

const columnStyle = (column) => ({
  width: column.width || 'auto',
  textAlign: column.align || 'left',
})
</script>

<style scoped>
.ui-table table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-14);
}

.ui-table th,
.ui-table td {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  border-bottom: 1px solid var(--pm-border);
  background: white;
}

.ui-table thead th {
  position: sticky;
  top: 0;
  background: #fefefe;
  z-index: 1;
  font-size: var(--text-12);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--pm-slate);
}

.ui-table tbody tr:hover {
  background: rgba(48, 72, 200, 0.05);
}

.ui-table tbody tr {
  transition: background 0.2s ease;
}

.sort-button {
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.sort-indicator {
  width: 6px;
  height: 6px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  opacity: 0.4;
}

.sort-indicator.asc {
  transform: rotate(-135deg);
  opacity: 0.8;
}

.sort-indicator.desc {
  transform: rotate(45deg);
  opacity: 0.8;
}

.empty-state {
  text-align: center;
  padding: var(--space-5);
  color: var(--pm-muted);
}
</style>

