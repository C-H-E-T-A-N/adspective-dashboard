import express from "express";
import cors from "cors";
import { requireAuth } from "./auth.js";
import { authRouter } from "./routes/auth.js";
import {
  getOverview,
  getCampaigns,
  getAudience,
  getCreatives,
  getReports,
} from "./routes/dashboard.js";
import {
  getShell,
  getProfile,
  updateProfile,
  getSettings,
  updateSettings,
  listNotifications,
  markNotificationRead,
  markAllRead,
} from "./routes/account.js";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRouter);

app.get("/api/shell", requireAuth, getShell);
app.get("/api/overview", requireAuth, getOverview);
app.get("/api/campaigns", requireAuth, getCampaigns);
app.get("/api/audience", requireAuth, getAudience);
app.get("/api/creatives", requireAuth, getCreatives);
app.get("/api/reports", requireAuth, getReports);
app.get("/api/profile", requireAuth, getProfile);
app.put("/api/profile", requireAuth, updateProfile);
app.get("/api/settings", requireAuth, getSettings);
app.put("/api/settings", requireAuth, updateSettings);
app.get("/api/notifications", requireAuth, listNotifications);
app.post("/api/notifications/read-all", requireAuth, markAllRead);
app.post("/api/notifications/:id/read", requireAuth, markNotificationRead);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

export default app;
