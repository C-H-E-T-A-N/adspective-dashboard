import { Notification, publicUser } from "../models.js";

function spentFromSettings(settings) {
  const monthly = settings?.monthlyBudget ?? 120000;
  const used = Math.round(monthly * 0.72);
  return { monthlyBudget: monthly, used, usedPct: Math.round((used / monthly) * 100) };
}

export async function getShell(req, res) {
  const items = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(8).lean();
  const unreadCount = await Notification.countDocuments({ userId: req.user._id, read: false });
  res.json({
    user: publicUser(req.user),
    budget: spentFromSettings(req.user.settings),
    notifications: items,
    unreadCount,
  });
}

export async function getProfile(req, res) {
  res.json({ email: req.user.email, profile: req.user.profile });
}

export async function updateProfile(req, res) {
  const next = { ...req.user.profile, ...req.body };
  if (next.name) {
    next.initials = String(next.name)
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
  req.user.profile = next;
  req.user.markModified("profile");
  await req.user.save();
  res.json({ email: req.user.email, profile: req.user.profile });
}

export async function getSettings(req, res) {
  res.json({ settings: req.user.settings, budget: spentFromSettings(req.user.settings) });
}

export async function updateSettings(req, res) {
  const body = req.body || {};
  req.user.settings = {
    ...req.user.settings,
    ...body,
    monthlyBudget:
      body.monthlyBudget != null ? Number(body.monthlyBudget) : req.user.settings.monthlyBudget,
    linkedAccounts: { ...req.user.settings.linkedAccounts, ...body.linkedAccounts },
    notifications: { ...req.user.settings.notifications, ...body.notifications },
    security: { ...req.user.settings.security, ...body.security },
    preferences: { ...req.user.settings.preferences, ...body.preferences },
    billing: { ...req.user.settings.billing, ...body.billing },
  };
  req.user.markModified("settings");
  await req.user.save();
  res.json({ settings: req.user.settings, budget: spentFromSettings(req.user.settings) });
}

export async function listNotifications(req, res) {
  const items = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();
  const unreadCount = items.filter((n) => !n.read).length;
  res.json({ items, unreadCount });
}

export async function markNotificationRead(req, res) {
  await Notification.updateOne({ _id: req.params.id, userId: req.user._id }, { $set: { read: true } });
  const unreadCount = await Notification.countDocuments({ userId: req.user._id, read: false });
  res.json({ ok: true, unreadCount });
}

export async function markAllRead(req, res) {
  await Notification.updateMany({ userId: req.user._id, read: false }, { $set: { read: true } });
  res.json({ ok: true, unreadCount: 0 });
}
