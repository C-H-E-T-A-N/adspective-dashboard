<script setup lang="ts">
import { ref } from "vue";
import { Bell, Building2, CreditCard, Link2, Shield, SlidersHorizontal } from "lucide-vue-next";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import UiInput from "@/components/ui/UiInput.vue";
import UiSwitch from "@/components/ui/UiSwitch.vue";
import { useApi } from "@/composables/useApi";
import { api } from "@/lib/api";
import type { Settings } from "@/lib/types";

const tabs = [
  { id: "account", label: "Account", icon: Building2 },
  { id: "linked", label: "Linked accounts", icon: Link2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing & budgets", icon: CreditCard },
  { id: "security", label: "Security", icon: Shield },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
] as const;

type TabId = (typeof tabs)[number]["id"];
const tab = ref<TabId>("account");
const { data, loading, error, reload } = useApi<{ settings: Settings }>("/settings");
const saving = ref(false);
const saved = ref(false);

async function save() {
  if (!data.value) return;
  saving.value = true;
  saved.value = false;
  await api("/settings", { method: "PUT", body: JSON.stringify(data.value.settings) });
  saving.value = false;
  saved.value = true;
  await reload();
}

function toggleLinked(key: "meta" | "google") {
  if (!data.value) return;
  data.value.settings.linkedAccounts[key].connected = !data.value.settings.linkedAccounts[key].connected;
}
</script>

<template>
  <DashboardShell title="Settings" subtitle="Account, billing and linked ad platforms — same structure as Meta and Google Ads">
    <template #actions>
      <UiButton size="sm" :disabled="saving || loading" @click="save">
        {{ saved ? "Saved" : saving ? "Saving…" : "Save changes" }}
      </UiButton>
    </template>

    <PageStatus :loading="loading" :error="error">
      <div v-if="data" class="grid gap-4 lg:grid-cols-[220px_1fr]">
        <nav class="surface-panel h-fit p-2">
          <button
            v-for="item in tabs"
            :key="item.id"
            type="button"
            class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
            :class="tab === item.id ? 'bg-secondary font-medium text-foreground' : ''"
            @click="tab = item.id"
          >
            <component :is="item.icon" class="size-4" />
            {{ item.label }}
          </button>
        </nav>

        <div class="space-y-4">
          <div v-if="tab === 'account'" class="surface-panel p-5">
            <h3 class="text-sm font-semibold">Account</h3>
            <p class="mb-4 text-xs text-muted-foreground">Business-level settings used for reporting and billing.</p>
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="space-y-2 text-sm">
                <span>Currency</span>
                <UiInput v-model="data.settings.currency" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Timezone</span>
                <UiInput v-model="data.settings.timezone" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Default date range</span>
                <select
                  v-model="data.settings.dateRange"
                  class="h-9 w-full rounded-md border border-input bg-card px-3 text-sm"
                >
                  <option value="last_7_days">Last 7 days</option>
                  <option value="last_14_days">Last 14 days</option>
                  <option value="last_30_days">Last 30 days</option>
                </select>
              </label>
              <label class="space-y-2 text-sm">
                <span>Language</span>
                <UiInput v-model="data.settings.language" class="bg-card" />
              </label>
            </div>
          </div>

          <div v-else-if="tab === 'linked'" class="space-y-4">
            <div class="surface-panel p-5">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h3 class="text-sm font-semibold">Meta Ads</h3>
                  <p class="text-xs text-muted-foreground">{{ data.settings.linkedAccounts.meta.name }}</p>
                  <p class="mt-1 font-mono text-xs text-muted-foreground">
                    {{ data.settings.linkedAccounts.meta.accountId }}
                  </p>
                </div>
                <UiButton variant="outline" size="sm" @click="toggleLinked('meta')">
                  {{ data.settings.linkedAccounts.meta.connected ? "Disconnect" : "Connect" }}
                </UiButton>
              </div>
              <p class="mt-3 text-xs" :class="data.settings.linkedAccounts.meta.connected ? 'text-success' : 'text-muted-foreground'">
                {{ data.settings.linkedAccounts.meta.connected ? "Connected · delivery enabled" : "Disconnected" }}
              </p>
            </div>
            <div class="surface-panel p-5">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h3 class="text-sm font-semibold">Google Ads</h3>
                  <p class="text-xs text-muted-foreground">{{ data.settings.linkedAccounts.google.name }}</p>
                  <p class="mt-1 font-mono text-xs text-muted-foreground">
                    {{ data.settings.linkedAccounts.google.accountId }}
                  </p>
                </div>
                <UiButton variant="outline" size="sm" @click="toggleLinked('google')">
                  {{ data.settings.linkedAccounts.google.connected ? "Disconnect" : "Connect" }}
                </UiButton>
              </div>
              <p class="mt-3 text-xs" :class="data.settings.linkedAccounts.google.connected ? 'text-success' : 'text-muted-foreground'">
                {{ data.settings.linkedAccounts.google.connected ? "Connected · delivery enabled" : "Disconnected" }}
              </p>
            </div>
          </div>

          <div v-else-if="tab === 'notifications'" class="surface-panel divide-y divide-border p-2">
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.inApp" label="In-app inbox" hint="Bell alerts in the dashboard header" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.email" label="Email" hint="Daily and weekly summaries to your work inbox" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.slack" label="Slack" hint="Post pacing and fatigue alerts to the growth channel" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.weeklyDigest" label="Weekly performance digest" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.spendAlerts" label="Spend and budget alerts" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.fatigueAlerts" label="Creative fatigue alerts" />
            </div>
            <div class="p-4">
              <UiSwitch v-model="data.settings.notifications.policyAlerts" label="Policy and disapprovals" />
            </div>
          </div>

          <div v-else-if="tab === 'billing'" class="surface-panel p-5">
            <h3 class="text-sm font-semibold">Billing & budgets</h3>
            <p class="mb-4 text-xs text-muted-foreground">{{ data.settings.billing.plan }} · {{ data.settings.billing.paymentMethod }}</p>
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="space-y-2 text-sm">
                <span>Monthly ad budget (USD)</span>
                <UiInput v-model.number="data.settings.monthlyBudget" type="number" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Billing email</span>
                <UiInput v-model="data.settings.billing.billingEmail" class="bg-card" />
              </label>
            </div>
          </div>

          <div v-else-if="tab === 'security'" class="surface-panel p-5 space-y-6">
            <UiSwitch
              v-model="data.settings.security.twoFactorEnabled"
              label="Two-factor authentication"
              hint="Require a one-time code in addition to your password"
            />
            <p class="text-xs text-muted-foreground">
              Sessions expire after 7 days. Sign out from the profile menu to revoke this browser.
            </p>
          </div>

          <div v-else class="surface-panel p-5 space-y-6">
            <UiSwitch
              v-model="data.settings.preferences.compactNumbers"
              label="Compact numbers"
              hint="Show 7.2k instead of 7,200 in tables"
            />
            <label class="block space-y-2 text-sm">
              <span>Default platform filter</span>
              <select
                v-model="data.settings.preferences.defaultPlatform"
                class="h-9 w-full max-w-xs rounded-md border border-input bg-card px-3 text-sm"
              >
                <option value="all">All platforms</option>
                <option value="meta">Meta</option>
                <option value="google">Google</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
