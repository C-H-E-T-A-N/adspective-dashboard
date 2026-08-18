<script setup lang="ts">
import { computed } from "vue";
import { ArrowDownRight, ArrowUpRight } from "lucide-vue-next";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    label: string;
    value: string;
    delta: number;
    hint?: string;
    series?: number[];
    tone?: "primary" | "violet" | "amber" | "green";
  }>(),
  { tone: "primary" },
);

const positive = computed(() => props.delta >= 0);
const points = computed(() => {
  const data = props.series ?? [4, 6, 5, 8, 7, 10, 12];
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  return data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 36 - ((v - min) / span) * 32;
      return `${x},${y}`;
    })
    .join(" ");
});

const stroke = computed(
  () =>
    ({
      primary: "var(--chart-1)",
      violet: "var(--chart-2)",
      amber: "var(--chart-3)",
      green: "var(--chart-5)",
    })[props.tone],
);

const fillId = computed(() => `spark-${props.label.replace(/\s+/g, "-")}`);
</script>

<template>
  <div class="surface-panel p-5">
    <p class="text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {{ label }}
    </p>
    <div class="mt-2 flex items-end justify-between gap-3">
      <p class="numeric text-2xl font-semibold">{{ value }}</p>
      <span
        :class="
          cn(
            'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
            positive ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive',
          )
        "
      >
        <ArrowUpRight v-if="positive" class="size-3" />
        <ArrowDownRight v-else class="size-3" />
        {{ Math.abs(delta) }}%
      </span>
    </div>
    <div class="mt-3 h-10">
      <svg viewBox="0 0 100 40" class="h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient :id="fillId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" :stop-color="stroke" stop-opacity="0.45" />
            <stop offset="100%" :stop-color="stroke" stop-opacity="0" />
          </linearGradient>
        </defs>
        <polygon :points="`0,40 ${points} 100,40`" :fill="`url(#${fillId})`" />
        <polyline
          fill="none"
          :stroke="stroke"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
          :points="points"
        />
      </svg>
    </div>
    <p v-if="hint" class="mt-1 text-xs text-muted-foreground">{{ hint }}</p>
  </div>
</template>
