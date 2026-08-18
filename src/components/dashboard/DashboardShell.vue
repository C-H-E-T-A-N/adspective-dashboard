<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import {
  BarChart3,
  CalendarRange,
  Images,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Search,
  Settings,
  UserRound,
  Users,
} from "lucide-vue-next";
import UiButton from "@/components/ui/UiButton.vue";
import UiInput from "@/components/ui/UiInput.vue";
import NotificationInbox from "@/components/dashboard/NotificationInbox.vue";
import { api, clearToken } from "@/lib/api";
import type { NotificationItem, Profile, Settings as AccountSettings } from "@/lib/types";

defineProps<{
  title: string;
  subtitle: string;
}>();

const route = useRoute();
const router = useRouter();

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/campaigns", label: "Campaigns", icon: Megaphone, exact: false },
  { to: "/audience", label: "Audience", icon: Users, exact: false },
  { to: "/creatives", label: "Creatives", icon: Images, exact: false },
  { to: "/reports", label: "Reports", icon: BarChart3, exact: false },
];

function isActive(to: string, exact: boolean) {
  return exact ? route.path === to : route.path.startsWith(to);
}

const profile = ref<Profile | null>(null);
const settings = ref<AccountSettings | null>(null);
const notifications = ref<NotificationItem[]>([]);
const unreadCount = ref(0);
const usedPct = ref(72);
const monthlyBudget = ref(120000);
const menuOpen = ref(false);
const menuRoot = ref<HTMLElement | null>(null);

function onDocClick(e: MouseEvent) {
  if (menuRoot.value && !menuRoot.value.contains(e.target as Node)) menuOpen.value = false;
}

async function loadShell() {
  const data = await api<{
    user: { profile: Profile; settings: AccountSettings };
    budget: { usedPct: number; monthlyBudget: number };
    notifications: NotificationItem[];
    unreadCount: number;
  }>("/shell");
  profile.value = data.user.profile;
  settings.value = data.user.settings;
  notifications.value = data.notifications;
  unreadCount.value = data.unreadCount;
  usedPct.value = data.budget.usedPct;
  monthlyBudget.value = data.budget.monthlyBudget;
}

function logout() {
  clearToken();
  void router.push("/login");
}

onMounted(() => {
  document.addEventListener("click", onDocClick);
  void loadShell().catch(() => undefined);
});
onUnmounted(() => document.removeEventListener("click", onDocClick));
</script>

<template>
  <div class="flex min-h-screen bg-background">
    <aside
      class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar px-4 py-6 lg:flex"
    >
      <RouterLink to="/" class="mb-8 flex items-center gap-2 px-2">
        <span class="grid size-9 place-items-center rounded-xl bg-primary font-bold text-primary-foreground">
          A
        </span>
        <span class="text-sm font-semibold tracking-tight text-sidebar-foreground">Adspective</span>
      </RouterLink>

      <nav class="flex flex-1 flex-col gap-1">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          :class="isActive(item.to, item.exact) ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' : ''"
        >
          <component :is="item.icon" class="size-4" />
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="surface-panel mt-6 p-4">
        <p class="text-xs font-medium text-foreground">Budget pacing</p>
        <p class="mt-1 text-xs text-muted-foreground">
          {{ usedPct }}% of ${{ Math.round(monthlyBudget / 1000) }}k monthly budget used
        </p>
        <div class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div class="h-full rounded-full bg-primary" :style="{ width: `${usedPct}%` }" />
        </div>
      </div>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div class="flex items-center gap-3 px-4 py-3 md:px-8">
          <div class="relative hidden max-w-sm flex-1 md:block">
            <Search class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <UiInput
              placeholder="Search campaigns, ad sets, keywords…"
              class="h-9 border-border bg-card pl-9"
            />
          </div>
          <div class="ml-auto flex items-center gap-2">
            <UiButton variant="outline" size="sm" class="gap-2">
              <CalendarRange class="size-4" />
              {{ settings?.dateRange === "last_14_days" ? "Last 14 days" : "Custom range" }}
            </UiButton>
            <NotificationInbox :items="notifications" :unread-count="unreadCount" @refresh="loadShell" />
            <UiButton variant="ghost" size="icon" aria-label="Settings" @click="router.push('/settings')">
              <Settings class="size-4" />
            </UiButton>
            <div ref="menuRoot" class="relative">
              <button
                type="button"
                class="grid size-8 place-items-center rounded-full bg-secondary text-xs font-medium"
                @click.stop="menuOpen = !menuOpen"
              >
                {{ profile?.initials || "CS" }}
              </button>
              <div
                v-if="menuOpen"
                class="absolute right-0 z-40 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-popover py-1 shadow-[var(--shadow-elevated)]"
              >
                <div class="border-b border-border px-3 py-2">
                  <p class="text-sm font-medium">{{ profile?.name }}</p>
                  <p class="truncate text-xs text-muted-foreground">{{ profile?.title }}</p>
                </div>
                <RouterLink
                  to="/profile"
                  class="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                  @click="menuOpen = false"
                >
                  <UserRound class="size-4" /> Profile
                </RouterLink>
                <RouterLink
                  to="/settings"
                  class="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                  @click="menuOpen = false"
                >
                  <Settings class="size-4" /> Settings
                </RouterLink>
                <button
                  type="button"
                  class="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                  @click="logout"
                >
                  <LogOut class="size-4" /> Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
        <nav class="flex gap-1 overflow-x-auto border-t border-border px-4 py-2 lg:hidden">
          <RouterLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground"
            :class="isActive(item.to, item.exact) ? 'bg-secondary text-foreground' : ''"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </header>

      <main class="flex-1 px-4 py-6 md:px-8">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 class="text-2xl font-semibold tracking-tight">{{ title }}</h1>
            <p class="mt-1 text-sm text-muted-foreground">{{ subtitle }}</p>
          </div>
          <slot name="actions" />
        </div>
        <slot />
      </main>
    </div>
  </div>
</template>
