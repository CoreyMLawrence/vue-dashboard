<template>
  <section class="ui-card">
    <header v-if="$slots.header" class="ui-card__header">
      <slot name="header" />
    </header>
    <div class="ui-card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="ui-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<script setup></script>

<style scoped>
.ui-card {
  background: var(--pm-card);
  border: 1px solid var(--pm-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ui-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.ui-card:focus-within {
  box-shadow: var(--shadow-md);
}

.ui-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
}

.ui-card__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.ui-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--text-12);
  color: var(--pm-muted);
}
</style>

