import { onMounted, ref, type Ref } from "vue";
import { api } from "@/lib/api";

export function useApi<T>(path: string | (() => string)) {
  const data = ref<T | null>(null) as Ref<T | null>;
  const loading = ref(true);
  const error = ref<string | null>(null);

  async function reload() {
    loading.value = true;
    error.value = null;
    try {
      const url = typeof path === "function" ? path() : path;
      data.value = await api<T>(url);
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load";
    } finally {
      loading.value = false;
    }
  }

  onMounted(reload);
  return { data, loading, error, reload };
}
