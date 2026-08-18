<script setup lang="ts">
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import UiButton from "@/components/ui/UiButton.vue";
import UiInput from "@/components/ui/UiInput.vue";
import { api, setToken } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

const router = useRouter();
const route = useRoute();
const email = ref("cs@adspective.io");
const password = ref("demo1234");
const name = ref("");
const mode = ref<"signin" | "signup">("signin");
const busy = ref(false);
const error = ref<string | null>(null);

function nextPath() {
  const next = route.query["next"];
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

async function submit() {
  busy.value = true;
  error.value = null;
  try {
    const path = mode.value === "signup" ? "/auth/signup" : "/auth/login";
    const body =
      mode.value === "signup"
        ? { email: email.value, password: password.value, name: name.value || email.value }
        : { email: email.value, password: password.value };
    const result = await api<{ token: string; user: SessionUser }>(path, {
      method: "POST",
      body: JSON.stringify(body),
    });
    setToken(result.token);
    await router.push(nextPath());
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Could not sign in";
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-background p-6">
    <div class="surface-panel w-full max-w-md rounded-2xl p-8">
      <h1 class="text-2xl font-semibold text-foreground">
        {{ mode === "signin" ? "Sign in" : "Create an account" }}
      </h1>
      <p class="mt-1 text-sm text-muted-foreground">Access your Adspective analytics dashboard.</p>
      <p v-if="mode === 'signin'" class="mt-3 rounded-lg bg-secondary px-3 py-2 text-xs text-muted-foreground">
        Demo: <span class="text-foreground">cs@adspective.io</span> / <span class="text-foreground">demo1234</span>
      </p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <div v-if="mode === 'signup'" class="space-y-2">
          <label for="name" class="text-sm font-medium">Name</label>
          <UiInput id="name" v-model="name" required />
        </div>
        <div class="space-y-2">
          <label for="email" class="text-sm font-medium">Email</label>
          <UiInput id="email" v-model="email" type="email" required />
        </div>
        <div class="space-y-2">
          <label for="password" class="text-sm font-medium">Password</label>
          <UiInput id="password" v-model="password" type="password" required minlength="6" />
        </div>
        <p v-if="error" role="alert" class="text-sm text-destructive">{{ error }}</p>
        <UiButton type="submit" class="w-full" :disabled="busy">
          {{ mode === "signin" ? "Sign in" : "Sign up" }}
        </UiButton>
      </form>

      <button
        type="button"
        class="mt-4 w-full text-sm text-muted-foreground hover:text-foreground"
        @click="mode = mode === 'signin' ? 'signup' : 'signin'"
      >
        {{ mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in" }}
      </button>
    </div>
  </main>
</template>
