<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { Chart, type ChartConfiguration } from "chart.js/auto";

const props = defineProps<{
  config: ChartConfiguration;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);
let chart: Chart | null = null;

function render() {
  if (!canvasRef.value) return;
  chart?.destroy();
  chart = new Chart(canvasRef.value, props.config);
}

onMounted(render);
watch(
  () => props.config,
  () => render(),
  { deep: true },
);
onUnmounted(() => chart?.destroy());
</script>

<template>
  <canvas ref="canvasRef" />
</template>
