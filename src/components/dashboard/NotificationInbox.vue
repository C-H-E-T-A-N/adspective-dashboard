<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Bell, CheckCheck } from "lucide-vue-next";
import UiButton from "@/components/ui/UiButton.vue";
import { api } from "@/lib/api";
import type { NotificationItem } from "@/lib/types";

const props = defineProps<{
  items: NotificationItem[];
  unreadCount: number;
}>();

const emit = defineEmits<{
  refresh: [];
}>();

const router = useRouter();
const open = ref(false);
const root = ref<HTMLElement | null>(null);

function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false;
}

onMounted(() => document.addEventListener("click", onDocClick));
onUnmounted(() => document.removeEventListener("click", onDocClick));

function timeAgo(iso: string) {
  const delta = Date.now() - new Date(iso).getTime();
  const hours = Math.round(delta / 3_600_000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

async function openItem(item: NotificationItem) {
  if (!item.read) {
    await api(`/notifications/${item._id}/read`, { method: "POST" });
    emit("refresh");
  }
  open.value = false;
  void router.push(item.href || "/");
}

async function markAll() {
  await api("/notifications/read-all", { method: "POST" });
  emit("refresh");
}
</script>

<template>
  <div ref="root" class="relative">
    <UiButton variant="ghost" size="icon" aria-label="Notifications" @click.stop="open = !open">
      <Bell class="size-4" />
      <span
        v-if="unreadCount"
        class="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground"
      >
        {{ unreadCount > 9 ? "9+" : unreadCount }}
      </span>
    </UiButton>

    <div
      v-if="open"
      class="absolute right-0 z-40 mt-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-xl border border-border bg-popover shadow-[var(--shadow-elevated)]"
    >
      <div class="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <p class="text-sm font-semibold">Notifications</p>
          <p class="text-xs text-muted-foreground">Account, budget and delivery alerts</p>
        </div>
        <button
          v-if="unreadCount"
          type="button"
          class="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          @click="markAll"
        >
          <CheckCheck class="size-3.5" /> Mark all read
        </button>
      </div>
      <ul class="max-h-96 overflow-y-auto">
        <li v-if="!items.length" class="px-4 py-8 text-center text-sm text-muted-foreground">
          You are all caught up.
        </li>
        <li v-for="item in items" :key="item._id">
          <button
            type="button"
            class="flex w-full gap-3 px-4 py-3 text-left hover:bg-accent/50"
            @click="openItem(item)"
          >
            <span
              class="mt-1.5 size-2 shrink-0 rounded-full"
              :class="item.read ? 'bg-muted' : 'bg-primary'"
            />
            <span class="min-w-0">
              <span class="block text-sm font-medium">{{ item.title }}</span>
              <span class="mt-0.5 block text-xs text-muted-foreground">{{ item.body }}</span>
              <span class="mt-1 block text-[11px] text-muted-foreground">{{ timeAgo(item.createdAt) }}</span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
