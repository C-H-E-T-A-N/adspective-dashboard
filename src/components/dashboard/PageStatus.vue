<script setup lang="ts">
defineProps<{
  loading: boolean;
  error?: string | null;
}>();
</script>

<template>
  <div v-if="loading" class="surface-panel p-8 text-sm text-muted-foreground">Loading dashboard data…</div>
  <div v-else-if="error" class="surface-panel p-8 text-sm text-destructive">{{ error }}</div>
  <div v-else>
    <slot />
  </div>
</template>
