<template>
  <div class="ui-filter-bar">
    <UiInput
      class="search"
      :model-value="search"
      :placeholder="searchPlaceholder"
      aria-label="Search"
      @update:model-value="$emit('update:search', $event)"
    />
    <div class="chips">
      <button
        v-for="segment in segments"
        :key="segment.id"
        class="chip"
        :class="{ active: activeSegment === segment.id }"
        @click="$emit('update:activeSegment', segment.id)"
      >
        {{ segment.label }}
        <span v-if="segment.count != null" class="count">{{ segment.count }}</span>
      </button>
    </div>
    <div class="filters">
      <label v-for="filter in filters" :key="filter.id" class="filter">
        <span class="filter-label">{{ filter.label }}</span>
        <select
          class="filter-select"
          :value="filter.value"
          @change="updateFilter(filter.id, $event.target.value)"
        >
          <option v-for="option in filter.options" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </label>
      <slot name="filters" />
    </div>
  </div>
</template>

<script setup>
import UiInput from './UiInput.vue'

const props = defineProps({
  search: { type: String, default: '' },
  searchPlaceholder: { type: String, default: 'Search' },
  segments: { type: Array, default: () => [] },
  activeSegment: { type: String, default: '' },
  filters: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:search', 'update:activeSegment', 'update:filters'])

const updateFilter = (id, value) => {
  const next = props.filters.map((filter) =>
    filter.id === id ? { ...filter, value } : filter
  )
  emit('update:filters', next)
}
</script>

<style scoped>
.ui-filter-bar {
  display: grid;
  gap: var(--space-3);
  background: white;
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-card);
  padding: var(--space-3);
}

.search {
  width: 100%;
}

.chips {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.chip {
  border: 1px solid var(--pm-border);
  background: #fefefe;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  font-size: var(--text-12);
  cursor: pointer;
  color: var(--pm-slate);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.chip.active {
  background: rgba(48, 72, 200, 0.12);
  border-color: rgba(48, 72, 200, 0.4);
  color: var(--pm-blue);
}

.count {
  background: white;
  border-radius: var(--radius-pill);
  padding: 2px 6px;
  font-size: 10px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}

.filter {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: var(--text-12);
  color: var(--pm-slate);
}

.filter-select {
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-input);
  padding: 6px 10px;
  background: white;
}
</style>

