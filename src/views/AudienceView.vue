<script setup lang="ts">
import { computed } from "vue";
import type { ChartConfiguration } from "chart.js";
import { UserPlus } from "lucide-vue-next";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import MetricCard from "@/components/dashboard/MetricCard.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import BaseChart from "@/components/charts/BaseChart.vue";
import { useApi } from "@/composables/useApi";
import { formatCompact, type Metric } from "@/lib/types";
import { baseOptions, chartColors } from "@/lib/chart-theme";

type Audience = {
  metrics: Metric[];
  audienceByAge: { bucket: string; meta: number; google: number }[];
  audienceByDevice: { name: string; value: number; color: string }[];
  geoRows: { region: string; users: number; share: number; roas: number }[];
  hourlyEngagement: { hour: string; value: number }[];
};

const { data, loading, error } = useApi<Audience>("/audience");
const age = computed(() => data.value?.audienceByAge ?? []);
const devices = computed(() => data.value?.audienceByDevice ?? []);
const hours = computed(() => data.value?.hourlyEngagement ?? []);

const ageConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: age.value.map((d) => d.bucket),
      datasets: [
        { label: "Meta", data: age.value.map((d) => d.meta), backgroundColor: c.chart2, borderRadius: 4 },
        { label: "Google", data: age.value.map((d) => d.google), backgroundColor: c.chart1, borderRadius: 4 },
      ],
    },
    options: baseOptions(),
  };
});

const deviceConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  const palette = [c.chart1, c.chart2, c.chart3, c.chart4];
  return {
    type: "doughnut",
    data: {
      labels: devices.value.map((d) => d.name),
      datasets: [{ data: devices.value.map((d) => d.value), backgroundColor: palette, borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.raw}%` } } },
    },
  };
});

const radarConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "radar",
    data: {
      labels: hours.value.map((d) => d.hour),
      datasets: [
        {
          label: "Engagement",
          data: hours.value.map((d) => d.value),
          borderColor: c.chart1,
          backgroundColor: `color-mix(in oklab, ${c.chart1} 35%, transparent)`,
          fill: true,
          pointRadius: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          angleLines: { color: c.border },
          grid: { color: c.border },
          pointLabels: { color: c.muted, font: { size: 11 } },
          ticks: { display: false },
        },
      },
    },
  };
});
</script>

<template>
  <DashboardShell title="Audience insights" subtitle="Who is seeing and converting on your ads">
    <template #actions>
      <UiButton size="sm" class="gap-2"><UserPlus class="size-4" /> Build segment</UiButton>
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

      <div class="mt-4 grid gap-4 xl:grid-cols-3">
        <div class="surface-panel p-5 xl:col-span-2">
          <h2 class="text-sm font-semibold">Age distribution by platform</h2>
          <p class="text-xs text-muted-foreground">Share of conversions (%)</p>
          <div class="mt-4 h-64"><BaseChart :config="ageConfig" /></div>
        </div>
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Devices</h2>
          <div class="h-52"><BaseChart :config="deviceConfig" /></div>
          <ul class="mt-2 space-y-2 text-xs">
            <li v-for="d in devices" :key="d.name" class="flex items-center gap-2">
              <span class="size-2 rounded-full" :style="{ background: d.color }" />
              <span class="flex-1 text-muted-foreground">{{ d.name }}</span>
              <span class="numeric">{{ d.value }}%</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-3">
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Engagement by hour</h2>
          <p class="text-xs text-muted-foreground">Indexed, peak = 100</p>
          <div class="mt-4 h-64"><BaseChart :config="radarConfig" /></div>
        </div>
        <div class="surface-panel p-5 xl:col-span-2">
          <h2 class="text-sm font-semibold">Top geographies</h2>
          <p class="text-xs text-muted-foreground">Users reached and efficiency</p>
          <div class="mt-4 space-y-3">
            <div v-for="g in data?.geoRows" :key="g.region" class="flex items-center gap-4">
              <span class="w-36 shrink-0 text-sm">{{ g.region }}</span>
              <div class="h-2 flex-1 rounded-full bg-muted">
                <div class="h-full rounded-full bg-primary" :style="{ width: `${g.share * 2.4}%` }" />
              </div>
              <span class="numeric w-16 text-right text-xs text-muted-foreground">{{ formatCompact(g.users) }}</span>
              <span class="numeric w-14 text-right text-xs font-medium">{{ g.roas.toFixed(1) }}x</span>
            </div>
          </div>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
