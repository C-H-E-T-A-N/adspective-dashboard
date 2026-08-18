import { createRouter, createWebHistory } from "vue-router";
import OverviewView from "@/views/OverviewView.vue";
import CampaignsView from "@/views/CampaignsView.vue";
import AudienceView from "@/views/AudienceView.vue";
import CreativesView from "@/views/CreativesView.vue";
import ReportsView from "@/views/ReportsView.vue";
import LoginView from "@/views/LoginView.vue";
import ProfileView from "@/views/ProfileView.vue";
import SettingsView from "@/views/SettingsView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import { getToken } from "@/lib/api";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login", component: LoginView, meta: { public: true } },
    { path: "/", name: "overview", component: OverviewView },
    { path: "/campaigns", name: "campaigns", component: CampaignsView },
    { path: "/audience", name: "audience", component: AudienceView },
    { path: "/creatives", name: "creatives", component: CreativesView },
    { path: "/reports", name: "reports", component: ReportsView },
    { path: "/profile", name: "profile", component: ProfileView },
    { path: "/settings", name: "settings", component: SettingsView },
    { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView, meta: { public: true } },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  if (to.meta.public) return true;
  if (!getToken()) {
    return { name: "login", query: { next: to.fullPath } };
  }
  return true;
});
