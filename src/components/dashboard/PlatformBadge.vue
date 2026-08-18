<script setup lang="ts">
import { cn } from "@/lib/utils";
import type { Platform } from "@/lib/types";

defineProps<{
  platform: Platform;
}>();
</script>

<template>
  <span
    :class="
      cn(
        'rounded-md px-2 py-0.5 text-[11px] font-medium',
        platform === 'meta' ? 'bg-chart-2/15 text-chart-2' : 'bg-chart-1/15 text-chart-1',
      )
    "
  >
    {{ platform === "meta" ? "Meta" : "Google" }}
  </span>
</template>
