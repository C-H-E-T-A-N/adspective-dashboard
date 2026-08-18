<script setup lang="ts">
import { computed } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  modelValue: boolean;
  label: string;
  hint?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

const track = computed(() =>
  cn(
    "relative h-6 w-11 shrink-0 rounded-full transition-colors",
    props.modelValue ? "bg-primary" : "bg-muted",
  ),
);
</script>

<template>
  <button type="button" class="flex w-full items-start justify-between gap-4 text-left" @click="emit('update:modelValue', !modelValue)">
    <span>
      <span class="block text-sm font-medium">{{ label }}</span>
      <span v-if="hint" class="mt-0.5 block text-xs text-muted-foreground">{{ hint }}</span>
    </span>
    <span :class="track">
      <span
        class="absolute top-0.5 size-5 rounded-full bg-background shadow transition-transform"
        :class="modelValue ? 'translate-x-5' : 'translate-x-0.5'"
      />
    </span>
  </button>
</template>
