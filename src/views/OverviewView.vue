<script setup lang="ts">
import { computed } from "vue";
import { Download, Sparkles } from "lucide-vue-next";
import type { ChartConfiguration } from "chart.js";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import MetricCard from "@/components/dashboard/MetricCard.vue";
import PlatformBadge from "@/components/dashboard/PlatformBadge.vue";
import StatusPill from "@/components/dashboard/StatusPill.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import BaseChart from "@/components/charts/BaseChart.vue";
import { useApi } from "@/composables/useApi";
import { formatCompact, formatCurrency, type Campaign, type Metric } from "@/lib/types";
import { baseOptions, chartColors } from "@/lib/chart-theme";

type Overview = {
  periodLabel: string;
  metrics: Metric[];
  performanceSeries: {
    date: string;
    spend: number;
    revenue: number;
    impressions: number;
    clicks: number;
    conversions: number;
  }[];
  platformSplit: { name: string; value: number; color: string }[];
  funnel: { stage: string; value: number }[];
  topCampaigns: Campaign[];
};

const { data, loading, error } = useApi<Overview>("/overview");
const series = computed(() => data.value?.performanceSeries ?? []);
const split = computed(() => data.value?.platformSplit ?? []);
const funnel = computed(() => data.value?.funnel ?? []);

const spendRevenueConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: series.value.map((d) => d.date),
      datasets: [
        {
          type: "line",
          label: "Revenue",
          data: series.value.map((d) => d.revenue),
          borderColor: c.chart1,
          backgroundColor: c.chart1,
          fill: false,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          order: 1,
        },
        {
          type: "bar",
          label: "Spend",
          data: series.value.map((d) => d.spend),
          backgroundColor: c.chart2,
          borderRadius: 4,
          barThickness: 14,
          order: 2,
        },
        {
          type: "line",
          label: "Conversions",
          data: series.value.map((d) => d.conversions),
          borderColor: c.chart3,
          backgroundColor: c.chart3,
          fill: false,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          order: 0,
        },
      ],
    },
    options: baseOptions(true),
  };
});

const platformConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  const palette = [c.chart1, c.chart2, c.chart3, c.chart4];
  return {
    type: "doughnut",
    data: {
      labels: split.value.map((p) => p.name),
      datasets: [{ data: split.value.map((p) => p.value), backgroundColor: palette, borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: { display: false },
        tooltip: {
          ...baseOptions().plugins?.tooltip,
          callbacks: { label: (ctx) => formatCurrency(Number(ctx.raw)) },
        },
      },
    },
  };
});

const impressionsConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: series.value.map((d) => d.date),
      datasets: [
        { label: "Impressions", data: series.value.map((d) => d.impressions), backgroundColor: c.chart2, borderRadius: 4 },
        { label: "Clicks", data: series.value.map((d) => d.clicks), backgroundColor: c.chart1, borderRadius: 4 },
      ],
    },
    options: baseOptions(true),
  };
});
</script>

<template>
  <DashboardShell title="Performance overview" :subtitle="data?.periodLabel || 'Connected ad accounts'">
    <template #actions>
      <div class="flex gap-2">
        <UiButton variant="outline" size="sm" class="gap-2"><Download class="size-4" /> Export</UiButton>
        <UiButton size="sm" class="gap-2"><Sparkles class="size-4" /> AI insights</UiButton>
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
          :hint="m.hint"
          :tone="m.tone"
          :series="m.series"
        />
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-3">
        <div class="surface-panel p-5 xl:col-span-2">
          <div class="mb-4 flex items-center justify-between">
            <div>
              <h2 class="text-sm font-semibold">Spend vs revenue</h2>
              <p class="text-xs text-muted-foreground">Daily, all platforms</p>
            </div>
            <div class="flex gap-1 rounded-lg bg-secondary p-1 text-xs">
              <button class="rounded-md bg-card px-2.5 py-1 text-foreground">Day</button>
              <button class="px-2.5 py-1 text-muted-foreground">Week</button>
              <button class="px-2.5 py-1 text-muted-foreground">Month</button>
            </div>
          </div>
          <div class="h-72"><BaseChart :config="spendRevenueConfig" /></div>
        </div>

        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Spend by platform</h2>
          <p class="text-xs text-muted-foreground">Share of total budget</p>
          <div class="h-52"><BaseChart :config="platformConfig" /></div>
          <ul class="mt-2 space-y-2">
            <li v-for="p in split" :key="p.name" class="flex items-center gap-2 text-xs">
              <span class="size-2 rounded-full" :style="{ background: p.color }" />
              <span class="flex-1 text-muted-foreground">{{ p.name }}</span>
              <span class="numeric">{{ formatCurrency(p.value) }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-3">
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Conversion funnel</h2>
          <p class="text-xs text-muted-foreground">Full period, blended</p>
          <ul class="mt-4 space-y-3">
            <li v-for="(s, i) in funnel" :key="s.stage">
              <div class="flex justify-between text-xs">
                <span class="text-muted-foreground">{{ s.stage }}</span>
                <span class="numeric">{{ formatCompact(s.value) }}</span>
              </div>
              <div class="mt-1.5 h-2 rounded-full bg-muted">
                <div
                  class="h-full rounded-full bg-primary"
                  :style="{
                    width: `${Math.max((s.value / (funnel[0]?.value ?? 1)) * 100, 3)}%`,
                    opacity: 1 - i * 0.13,
                  }"
                />
              </div>
            </li>
          </ul>
        </div>

        <div class="surface-panel p-5 xl:col-span-2">
          <h2 class="text-sm font-semibold">Top campaigns</h2>
          <p class="mb-4 text-xs text-muted-foreground">Ranked by return on ad spend</p>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-xs text-muted-foreground">
                  <th class="pb-2 font-medium">Campaign</th>
                  <th class="pb-2 font-medium">Status</th>
                  <th class="pb-2 text-right font-medium">Spend</th>
                  <th class="pb-2 text-right font-medium">Conv.</th>
                  <th class="pb-2 text-right font-medium">ROAS</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in data?.topCampaigns" :key="c.id" class="border-t border-border">
                  <td class="py-2.5">
                    <div class="flex items-center gap-2">
                      <PlatformBadge :platform="c.platform" />
                      <span class="truncate">{{ c.name }}</span>
                    </div>
                  </td>
                  <td class="py-2.5"><StatusPill :status="c.status" /></td>
                  <td class="numeric py-2.5 text-right">{{ formatCurrency(c.spend) }}</td>
                  <td class="numeric py-2.5 text-right">{{ c.conversions.toLocaleString() }}</td>
                  <td class="numeric py-2.5 text-right font-medium">{{ c.roas.toFixed(1) }}x</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="surface-panel mt-4 p-5">
        <h2 class="text-sm font-semibold">Impressions &amp; clicks</h2>
        <p class="text-xs text-muted-foreground">Reach quality over time</p>
        <div class="mt-4 h-56"><BaseChart :config="impressionsConfig" /></div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
