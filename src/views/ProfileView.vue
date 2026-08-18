<script setup lang="ts">
import { ref } from "vue";
import DashboardShell from "@/components/dashboard/DashboardShell.vue";
import PageStatus from "@/components/dashboard/PageStatus.vue";
import UiButton from "@/components/ui/UiButton.vue";
import UiInput from "@/components/ui/UiInput.vue";
import { useApi } from "@/composables/useApi";
import { api } from "@/lib/api";
import type { Profile } from "@/lib/types";

const { data, loading, error, reload } = useApi<{ email: string; profile: Profile }>("/profile");
const saving = ref(false);
const saved = ref(false);

async function save() {
  if (!data.value) return;
  saving.value = true;
  saved.value = false;
  await api("/profile", { method: "PUT", body: JSON.stringify(data.value.profile) });
  saving.value = false;
  saved.value = true;
  await reload();
}
</script>

<template>
  <DashboardShell title="Profile" subtitle="Your Adspective identity across Meta and Google accounts">
    <template #actions>
      <UiButton size="sm" :disabled="saving || loading" @click="save">
        {{ saved ? "Saved" : saving ? "Saving…" : "Save profile" }}
      </UiButton>
    </template>

    <PageStatus :loading="loading" :error="error">
      <div v-if="data" class="grid gap-4 xl:grid-cols-[280px_1fr]">
        <div class="surface-panel p-6 text-center">
          <div class="mx-auto grid size-20 place-items-center rounded-full bg-secondary text-xl font-semibold">
            {{ data.profile.initials }}
          </div>
          <h2 class="mt-4 text-lg font-semibold">{{ data.profile.name }}</h2>
          <p class="text-sm text-muted-foreground">{{ data.profile.title }}</p>
          <p class="mt-1 text-xs text-muted-foreground">{{ data.email }}</p>
          <p class="mt-4 text-xs text-muted-foreground">{{ data.profile.organization }}</p>
        </div>

        <div class="space-y-4">
          <div class="surface-panel p-5">
            <h3 class="text-sm font-semibold">Personal information</h3>
            <p class="mb-4 text-xs text-muted-foreground">Visible to teammates on this Adspective account.</p>
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="space-y-2 text-sm">
                <span>Full name</span>
                <UiInput v-model="data.profile.name" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Job title</span>
                <UiInput v-model="data.profile.title" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Organization</span>
                <UiInput v-model="data.profile.organization" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Phone</span>
                <UiInput v-model="data.profile.phone" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm sm:col-span-2">
                <span>Bio</span>
                <textarea
                  v-model="data.profile.bio"
                  rows="3"
                  class="flex w-full rounded-md border border-input bg-card px-3 py-2 text-sm"
                />
              </label>
            </div>
          </div>

          <div class="surface-panel p-5">
            <h3 class="text-sm font-semibold">Regional</h3>
            <div class="mt-4 grid gap-4 sm:grid-cols-2">
              <label class="space-y-2 text-sm">
                <span>Timezone</span>
                <UiInput v-model="data.profile.timezone" class="bg-card" />
              </label>
              <label class="space-y-2 text-sm">
                <span>Language</span>
                <UiInput v-model="data.profile.language" class="bg-card" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </PageStatus>
  </DashboardShell>
</template>
