<template>
  <div class="auth-layout">
    <div class="auth-shell">
      <slot />
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: linear-gradient(130deg, rgba(8, 16, 48, 0.08), rgba(48, 72, 200, 0.08));
  padding: var(--space-6) var(--space-4);
}

.auth-shell {
  width: min(520px, 100%);
}
</style>

