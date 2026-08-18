import type { ChartOptions, TooltipOptions } from "chart.js";
import { formatCompact } from "@/lib/types";

export function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function chartColors() {
  return {
    chart1: cssVar("--chart-1"),
    chart2: cssVar("--chart-2"),
    chart3: cssVar("--chart-3"),
    chart4: cssVar("--chart-4"),
    chart5: cssVar("--chart-5"),
    border: cssVar("--border"),
    muted: cssVar("--muted-foreground"),
    popover: cssVar("--popover"),
    popoverFg: cssVar("--popover-foreground"),
  };
}

export function tooltipDefaults(): Partial<TooltipOptions> {
  const c = chartColors();
  return {
    backgroundColor: c.popover,
    borderColor: c.border,
    borderWidth: 1,
    titleColor: c.muted,
    bodyColor: c.popoverFg,
    padding: 10,
  };
}

export function baseOptions(compactY = false): ChartOptions {
  const c = chartColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: c.muted, boxWidth: 12, font: { size: 12 } },
      },
      tooltip: tooltipDefaults(),
    },
    scales: {
      x: {
        ticks: { color: c.muted, font: { size: 11 } },
        grid: { display: false },
        border: { display: false },
      },
      y: {
        ticks: {
          color: c.muted,
          font: { size: 11 },
          callback: compactY
            ? (value) => formatCompact(Number(value))
            : undefined,
        },
        grid: { color: c.border },
        border: { display: false },
      },
    },
  };
}
