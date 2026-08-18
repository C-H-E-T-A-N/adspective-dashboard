<script setup lang="ts">
import { computed } from "vue";
import type { ChartConfiguration } from "chart.js";
import { Upload } from "lucide-vue-next";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import MetricCard from "@/components/dashboard/MetricCard.vue";
import PlatformBadge from "@/components/dashboard/PlatformBadge.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import BaseChart from "@/components/charts/BaseChart.vue";
import { useApi } from "@/composables/useApi";
import { formatCurrency, type Creative, type Metric } from "@/lib/types";
import { baseOptions, chartColors } from "@/lib/chart-theme";

function fatigueTone(v: number) {
  if (v < 30) return "bg-success";
  if (v < 60) return "bg-warning";
  return "bg-destructive";
}

const { data, loading, error } = useApi<{ creatives: Creative[]; metrics: Metric[] }>("/creatives");
const creatives = computed(() => data.value?.creatives ?? []);

const scatterConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bubble",
    data: {
      datasets: [
        {
          label: "Creatives",
          data: creatives.value.map((item) => ({ x: item.ctr, y: item.roas, r: Math.max(item.spend / 400, 6) })),
          backgroundColor: c.chart1,
        },
      ],
    },
    options: {
      ...baseOptions(),
      plugins: {
        ...baseOptions().plugins,
        legend: { display: false },
        tooltip: {
          ...baseOptions().plugins?.tooltip,
          callbacks: {
            label: (ctx) => {
              const item = creatives.value[ctx.dataIndex];
              return item ? `${item.name}: CTR ${item.ctr}% · ROAS ${item.roas}x` : "";
            },
          },
        },
      },
      scales: {
        x: {
          ...baseOptions().scales?.x,
          title: { display: true, text: "CTR %", color: chartColors().muted, font: { size: 11 } },
        },
        y: {
          ...baseOptions().scales?.y,
          title: { display: true, text: "ROAS", color: chartColors().muted, font: { size: 11 } },
        },
      },
    },
  };
});
</script>

<template>
  <DashboardShell title="Creative performance" subtitle="Which assets earn attention and revenue">
    <template #actions>
      <UiButton size="sm" class="gap-2"><Upload class="size-4" /> Upload creative</UiButton>
    </template>

    <PageStatus :loading="loading" :error="error">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          v-for="m in data?.metrics"
          :key="m.label"
          :label="m.label"
          :value="m.value"
          :delta="m.delta"
          :hint="m.hint"
          :tone="m.tone"
        />
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-5">
        <div class="surface-panel p-5 xl:col-span-2">
          <h2 class="text-sm font-semibold">CTR vs ROAS</h2>
          <p class="text-xs text-muted-foreground">Bubble size = spend</p>
          <div class="mt-4 h-64"><BaseChart :config="scatterConfig" /></div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 xl:col-span-3">
          <article v-for="c in creatives" :key="c.id" class="surface-panel overflow-hidden">
            <div class="h-28" :style="{ backgroundImage: c.thumb }" />
            <div class="p-4">
              <div class="flex items-center gap-2">
                <PlatformBadge :platform="c.platform" />
                <span class="text-[11px] text-muted-foreground">{{ c.format }}</span>
              </div>
              <h3 class="mt-2 truncate text-sm font-medium">{{ c.name }}</h3>
              <dl class="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <dt class="text-muted-foreground">CTR</dt>
                  <dd class="numeric font-medium">{{ c.ctr }}%</dd>
                </div>
                <div>
                  <dt class="text-muted-foreground">CPA</dt>
                  <dd class="numeric font-medium">${{ c.cpa }}</dd>
                </div>
                <div>
                  <dt class="text-muted-foreground">ROAS</dt>
                  <dd class="numeric font-medium">{{ c.roas }}x</dd>
                </div>
              </dl>
              <div class="mt-3">
                <div class="flex justify-between text-[11px] text-muted-foreground">
                  <span>Fatigue</span>
                  <span class="numeric">{{ c.fatigue }}%</span>
                </div>
                <div class="mt-1 h-1.5 rounded-full bg-muted">
                  <div class="h-full rounded-full" :class="fatigueTone(c.fatigue)" :style="{ width: `${c.fatigue}%` }" />
                </div>
              </div>
              <p class="mt-3 text-[11px] text-muted-foreground">Spend {{ formatCurrency(c.spend) }}</p>
            </div>
          </article>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
