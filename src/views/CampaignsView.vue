<script setup lang="ts">
import { computed, ref } from "vue";
import type { ChartConfiguration } from "chart.js";
import { Filter, Plus, SlidersHorizontal } from "lucide-vue-next";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import MetricCard from "@/components/dashboard/MetricCard.vue";
import PlatformBadge from "@/components/dashboard/PlatformBadge.vue";
import StatusPill from "@/components/dashboard/StatusPill.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import UiInput from "@/components/ui/UiInput.vue";
import BaseChart from "@/components/charts/BaseChart.vue";
import { useApi } from "@/composables/useApi";
import { formatCompact, formatCurrency, type Campaign, type Metric } from "@/lib/types";
import { baseOptions, chartColors } from "@/lib/chart-theme";

const { data, loading, error } = useApi<{ campaigns: Campaign[]; metrics: Metric[] }>("/campaigns");
const platform = ref<"all" | "meta" | "google">("all");
const query = ref("");

const rows = computed(() =>
  (data.value?.campaigns ?? []).filter(
    (c) =>
      (platform.value === "all" || c.platform === platform.value) &&
      c.name.toLowerCase().includes(query.value.toLowerCase()),
  ),
);

const chartData = computed(() =>
  rows.value.map((c) => ({ name: c.name.split(" ")[0] ?? c.name, spend: c.spend, roas: c.roas })),
);

const spendConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "bar",
    data: {
      labels: chartData.value.map((d) => d.name),
      datasets: [{ label: "Spend", data: chartData.value.map((d) => d.spend), backgroundColor: c.chart1, borderRadius: 4 }],
    },
    options: { ...baseOptions(true), plugins: { ...baseOptions(true).plugins, legend: { display: false } } },
  };
});

const roasConfig = computed<ChartConfiguration>(() => {
  const c = chartColors();
  return {
    type: "line",
    data: {
      labels: chartData.value.map((d) => d.name),
      datasets: [
        {
          label: "ROAS",
          data: chartData.value.map((d) => d.roas),
          borderColor: c.chart3,
          backgroundColor: c.chart3,
          borderWidth: 2,
          tension: 0.3,
          pointRadius: 3,
        },
      ],
    },
    options: { ...baseOptions(), plugins: { ...baseOptions().plugins, legend: { display: false } } },
  };
});
</script>

<template>
  <DashboardShell title="Campaigns" :subtitle="`${rows.length} campaigns across Meta and Google Ads`">
    <template #actions>
      <div class="flex gap-2">
        <UiButton variant="outline" size="sm" class="gap-2"><SlidersHorizontal class="size-4" /> Columns</UiButton>
        <UiButton size="sm" class="gap-2"><Plus class="size-4" /> New campaign</UiButton>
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
        />
      </div>

      <div class="mt-4 grid gap-4 xl:grid-cols-2">
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">Spend by campaign</h2>
          <div class="mt-4 h-56"><BaseChart :config="spendConfig" /></div>
        </div>
        <div class="surface-panel p-5">
          <h2 class="text-sm font-semibold">ROAS distribution</h2>
          <div class="mt-4 h-56"><BaseChart :config="roasConfig" /></div>
        </div>
      </div>

      <div class="surface-panel mt-4">
        <div class="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div class="flex gap-1 rounded-lg bg-secondary p-1 text-xs">
            <button
              v-for="p in (['all', 'meta', 'google'] as const)"
              :key="p"
              class="capitalize"
              :class="platform === p ? 'rounded-md bg-card px-3 py-1 text-foreground' : 'px-3 py-1 text-muted-foreground'"
              @click="platform = p"
            >
              {{ p }}
            </button>
          </div>
          <UiInput v-model="query" placeholder="Filter by campaign name" class="h-9 max-w-xs bg-card" />
          <UiButton variant="ghost" size="sm" class="ml-auto gap-2"><Filter class="size-4" /> Saved views</UiButton>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[900px] text-sm">
            <thead>
              <tr class="text-left text-xs text-muted-foreground">
                <th class="p-4 font-medium">Campaign</th>
                <th class="p-4 font-medium">Objective</th>
                <th class="p-4 font-medium">Status</th>
                <th class="p-4 text-right font-medium">Spend</th>
                <th class="p-4 text-right font-medium">Impr.</th>
                <th class="p-4 text-right font-medium">Clicks</th>
                <th class="p-4 text-right font-medium">CTR</th>
                <th class="p-4 text-right font-medium">CPA</th>
                <th class="p-4 text-right font-medium">ROAS</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in rows" :key="c.id" class="border-t border-border transition-colors hover:bg-accent/40">
                <td class="p-4">
                  <div class="flex items-center gap-2">
                    <PlatformBadge :platform="c.platform" />
                    <span>{{ c.name }}</span>
                  </div>
                </td>
                <td class="p-4 text-muted-foreground">{{ c.objective }}</td>
                <td class="p-4"><StatusPill :status="c.status" /></td>
                <td class="numeric p-4 text-right">{{ formatCurrency(c.spend) }}</td>
                <td class="numeric p-4 text-right">{{ formatCompact(c.impressions) }}</td>
                <td class="numeric p-4 text-right">{{ formatCompact(c.clicks) }}</td>
                <td class="numeric p-4 text-right">{{ ((c.clicks / c.impressions) * 100).toFixed(2) }}%</td>
                <td class="numeric p-4 text-right">${{ (c.spend / c.conversions).toFixed(2) }}</td>
                <td class="numeric p-4 text-right font-medium">{{ c.roas.toFixed(1) }}x</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
