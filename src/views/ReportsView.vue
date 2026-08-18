<script setup lang="ts">
import { computed } from "vue";
import type { ChartConfiguration } from "chart.js";
import { CalendarClock, FileDown, Plus } from "lucide-vue-next";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import MetricCard from "@/components/dashboard/MetricCard.vue";
import StatusPill from "@/components/dashboard/StatusPill.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import BaseChart from "@/components/charts/BaseChart.vue";
import { useApi } from "@/composables/useApi";
import { type Metric } from "@/lib/types";
import { baseOptions, chartColors } from "@/lib/chart-theme";

type Reports = {
  reports: { name: string; cadence: string; channels: string; owner: string; status: string }[];
  attribution: { model: string; meta: number; google: number }[];
  performanceSeries: { date: string; spend: number; conversions: number }[];
  metrics: Metric[];
  totals: { label: string; value: string }[];
};

const { data, loading, error } = useApi<Reports>("/reports");
const attribution = computed(() => data.value?.attribution ?? []);
const weekly = computed(() => (data.value?.performanceSeries ?? []).slice(-7));

const attributionConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: attribution.value.map((d) => d.model),
      datasets: [
        { label: "Meta", data: attribution.value.map((d) => d.meta), backgroundColor: c.chart2, stack: "a" },
        { label: "Google", data: attribution.value.map((d) => d.google), backgroundColor: c.chart1, stack: "a" },
      ],
    },
    options: {
      ...baseOptions(),
      indexAxis: "y",
      scales: {
        x: { stacked: true, ticks: { color: c.muted, font: { size: 11 } }, grid: { color: c.border }, border: { display: false } },
        y: { stacked: true, ticks: { color: c.muted, font: { size: 11 } }, grid: { display: false }, border: { display: false } },
      },
    },
  };
});

const weeklyConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: weekly.value.map((d) => d.date),
      datasets: [
        { label: "Conversions", data: weekly.value.map((d) => d.conversions), backgroundColor: c.chart5, borderRadius: 4 },
        { label: "Spend", data: weekly.value.map((d) => d.spend), backgroundColor: c.chart3, borderRadius: 4 },
      ],
    },
    options: baseOptions(true),
  };
});
</script>

<template>
  <DashboardShell title="Reports & attribution" subtitle="Automated delivery and model comparison">
    <template #actions>
      <div class="flex gap-2">
        <UiButton variant="outline" size="sm" class="gap-2"><FileDown class="size-4" /> Export CSV</UiButton>
        <UiButton size="sm" class="gap-2"><Plus class="size-4" /> New report</UiButton>
      </div>
    </template>

    <PageStatus :loading="loading" :error="error">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          v-for="m in data?.metrics"
          :key="m.label"
          :label="m.label"
          :value="m.value"
          :delta="m.delta"
          :tone="m.tone"
        />
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-2">
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Attribution model comparison</h2>
          <p class="text-xs text-muted-foreground">Credited conversions (%)</p>
          <div class="mt-4 h-64"><BaseChart :config="attributionConfig" /></div>
        </div>
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Weekly summary snapshot</h2>
          <p class="text-xs text-muted-foreground">Conversions and spend</p>
          <div class="mt-4 h-64"><BaseChart :config="weeklyConfig" /></div>
        </div>
      </div>

      <div class="surface-panel mt-4">
        <div class="flex items-center gap-2 border-b border-border p-4">
          <CalendarClock class="size-4 text-muted-foreground" />
          <h2 class="text-sm font-semibold">Scheduled reports</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full min-w-[720px] text-sm">
            <thead>
              <tr class="text-left text-xs text-muted-foreground">
                <th class="p-4 font-medium">Report</th>
                <th class="p-4 font-medium">Cadence</th>
                <th class="p-4 font-medium">Channels</th>
                <th class="p-4 font-medium">Owner</th>
                <th class="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in data?.reports" :key="r.name" class="border-t border-border hover:bg-accent/40">
                <td class="p-4 font-medium">{{ r.name }}</td>
                <td class="p-4 text-muted-foreground">{{ r.cadence }}</td>
                <td class="p-4 text-muted-foreground">{{ r.channels }}</td>
                <td class="p-4 text-muted-foreground">{{ r.owner }}</td>
                <td class="p-4"><StatusPill :status="r.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="surface-panel mt-4 p-5">
        <h2 class="text-sm font-semibold">Period totals</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="row in data?.totals" :key="row.label" class="rounded-xl border border-border bg-card p-4">
            <p class="text-xs text-muted-foreground">{{ row.label }}</p>
            <p class="numeric mt-1 text-xl font-semibold">{{ row.value }}</p>
          </div>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
