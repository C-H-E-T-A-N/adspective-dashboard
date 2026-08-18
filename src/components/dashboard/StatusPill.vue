<script setup lang="ts">
import { cn } from "@/lib/utils";

defineProps<{
  status: string;
}>();

const map: Record<string, string> = {
  Active: "bg-success/15 text-success",
  Learning: "bg-warning/15 text-warning",
  Paused: "bg-muted text-muted-foreground",
  Ended: "bg-destructive/15 text-destructive",
};
</script>

<template>
  <span
    :class="
      cn('rounded-full px-2 py-0.5 text-[11px] font-medium', map[status] ?? 'bg-muted text-muted-foreground')
    "
  >
    {{ status }}
  </span>
</template>
