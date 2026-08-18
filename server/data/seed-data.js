export const performanceSeries = [
  { date: "Aug 1", spend: 4210, revenue: 15420, impressions: 412000, clicks: 9120, conversions: 288 },
  { date: "Aug 2", spend: 3980, revenue: 14110, impressions: 388000, clicks: 8640, conversions: 261 },
  { date: "Aug 3", spend: 4520, revenue: 17890, impressions: 441000, clicks: 9880, conversions: 331 },
  { date: "Aug 4", spend: 5110, revenue: 21230, impressions: 502000, clicks: 11240, conversions: 402 },
  { date: "Aug 5", spend: 4870, revenue: 19640, impressions: 478000, clicks: 10510, conversions: 371 },
  { date: "Aug 6", spend: 5340, revenue: 23980, impressions: 531000, clicks: 12080, conversions: 448 },
  { date: "Aug 7", spend: 5920, revenue: 26410, impressions: 588000, clicks: 13320, conversions: 491 },
  { date: "Aug 8", spend: 5610, revenue: 24870, impressions: 552000, clicks: 12640, conversions: 462 },
  { date: "Aug 9", spend: 6180, revenue: 29120, impressions: 611000, clicks: 14010, conversions: 528 },
  { date: "Aug 10", spend: 6420, revenue: 31240, impressions: 640000, clicks: 14780, conversions: 561 },
  { date: "Aug 11", spend: 6050, revenue: 28660, impressions: 598000, clicks: 13920, conversions: 512 },
  { date: "Aug 12", spend: 6790, revenue: 34120, impressions: 682000, clicks: 15640, conversions: 604 },
  { date: "Aug 13", spend: 7120, revenue: 36880, impressions: 714000, clicks: 16410, conversions: 641 },
  { date: "Aug 14", spend: 6880, revenue: 35210, impressions: 698000, clicks: 15980, conversions: 618 },
];

export const platformSplit = [
  { name: "Meta Ads", value: 46800, color: "var(--chart-1)" },
  { name: "Google Search", value: 38200, color: "var(--chart-2)" },
  { name: "YouTube", value: 14600, color: "var(--chart-3)" },
  { name: "Performance Max", value: 9400, color: "var(--chart-4)" },
];

export const funnel = [
  { stage: "Impressions", value: 7_240_000 },
  { stage: "Clicks", value: 183_400 },
  { stage: "Landing views", value: 141_800 },
  { stage: "Add to cart", value: 38_600 },
  { stage: "Purchases", value: 6_512 },
];

export const campaigns = [
  { id: "cmp_01", name: "Q3 Retargeting — Broad", platform: "meta", objective: "Conversions", status: "Active", spend: 18420, impressions: 2140000, clicks: 52400, conversions: 1842, roas: 4.8, trend: [3, 5, 4, 6, 7, 9, 11] },
  { id: "cmp_02", name: "Brand Search Exact", platform: "google", objective: "Search", status: "Active", spend: 12980, impressions: 812000, clicks: 41200, conversions: 2140, roas: 6.2, trend: [6, 6, 7, 7, 8, 9, 9] },
  { id: "cmp_03", name: "Lookalike 1% — Video", platform: "meta", objective: "Traffic", status: "Learning", spend: 9410, impressions: 1680000, clicks: 28900, conversions: 612, roas: 2.4, trend: [2, 3, 3, 4, 4, 5, 6] },
  { id: "cmp_04", name: "PMax — Full Catalog", platform: "google", objective: "Performance Max", status: "Active", spend: 15230, impressions: 1920000, clicks: 34800, conversions: 1188, roas: 3.9, trend: [4, 4, 5, 6, 6, 7, 8] },
  { id: "cmp_05", name: "Cold Prospecting — Carousel", platform: "meta", objective: "Awareness", status: "Paused", spend: 6120, impressions: 1410000, clicks: 18400, conversions: 214, roas: 1.3, trend: [5, 4, 4, 3, 3, 2, 2] },
  { id: "cmp_06", name: "YouTube Shorts Launch", platform: "google", objective: "Video views", status: "Active", spend: 7840, impressions: 3120000, clicks: 21600, conversions: 396, roas: 2.1, trend: [1, 2, 3, 4, 5, 6, 7] },
  { id: "cmp_07", name: "Cart Abandoners 7D", platform: "meta", objective: "Catalog sales", status: "Active", spend: 5310, impressions: 640000, clicks: 22800, conversions: 1420, roas: 8.4, trend: [7, 8, 8, 9, 9, 10, 12] },
  { id: "cmp_08", name: "Competitor Keywords", platform: "google", objective: "Search", status: "Ended", spend: 4180, impressions: 302000, clicks: 9800, conversions: 188, roas: 1.1, trend: [4, 3, 3, 2, 2, 1, 1] },
];

export const audienceByAge = [
  { bucket: "18-24", meta: 18, google: 11 },
  { bucket: "25-34", meta: 34, google: 29 },
  { bucket: "35-44", meta: 24, google: 27 },
  { bucket: "45-54", meta: 14, google: 19 },
  { bucket: "55-64", meta: 7, google: 9 },
  { bucket: "65+", meta: 3, google: 5 },
];

export const audienceByDevice = [
  { name: "Mobile", value: 62, color: "var(--chart-1)" },
  { name: "Desktop", value: 28, color: "var(--chart-2)" },
  { name: "Tablet", value: 7, color: "var(--chart-3)" },
  { name: "Connected TV", value: 3, color: "var(--chart-4)" },
];

export const geoRows = [
  { region: "United States", users: 184200, share: 41, roas: 4.6 },
  { region: "United Kingdom", users: 72400, share: 16, roas: 3.9 },
  { region: "Germany", users: 54800, share: 12, roas: 3.4 },
  { region: "India", users: 48100, share: 11, roas: 2.8 },
  { region: "Canada", users: 39200, share: 9, roas: 4.1 },
  { region: "Australia", users: 21800, share: 5, roas: 3.2 },
  { region: "Rest of world", users: 26900, share: 6, roas: 2.2 },
];

export const hourlyEngagement = [
  { hour: "00", value: 12 }, { hour: "03", value: 8 }, { hour: "06", value: 21 },
  { hour: "09", value: 54 }, { hour: "12", value: 78 }, { hour: "15", value: 91 },
  { hour: "18", value: 100 }, { hour: "21", value: 64 },
];

export const creatives = [
  { id: "cr_1", name: "Summer Drop — UGC Reel", platform: "meta", format: "Reel 9:16", thumb: "linear-gradient(135deg,#0ea5a4,#6366f1)", spend: 8420, ctr: 3.4, cpa: 18.2, roas: 5.4, fatigue: 22 },
  { id: "cr_2", name: "Founder Story 30s", platform: "meta", format: "Video 1:1", thumb: "linear-gradient(135deg,#f59e0b,#ef4444)", spend: 6210, ctr: 2.8, cpa: 22.6, roas: 4.1, fatigue: 48 },
  { id: "cr_3", name: "Responsive Search A", platform: "google", format: "RSA", thumb: "linear-gradient(135deg,#22d3ee,#3b82f6)", spend: 5120, ctr: 6.1, cpa: 12.4, roas: 6.8, fatigue: 14 },
  { id: "cr_4", name: "Catalog Carousel v3", platform: "meta", format: "Carousel", thumb: "linear-gradient(135deg,#a855f7,#ec4899)", spend: 4890, ctr: 1.9, cpa: 31.8, roas: 2.2, fatigue: 71 },
  { id: "cr_5", name: "Shorts Hook Test B", platform: "google", format: "Shorts", thumb: "linear-gradient(135deg,#34d399,#0ea5a4)", spend: 3980, ctr: 2.4, cpa: 25.1, roas: 3.0, fatigue: 33 },
  { id: "cr_6", name: "Static Offer 20% Off", platform: "meta", format: "Image 4:5", thumb: "linear-gradient(135deg,#fbbf24,#10b981)", spend: 3410, ctr: 2.1, cpa: 27.9, roas: 2.7, fatigue: 58 },
];

export const reportPresets = [
  { name: "Weekly performance digest", cadence: "Every Monday, 08:00", channels: "Email · Slack", owner: "Growth team", status: "Active", recipients: 12, deliveries: 48 },
  { name: "Creative fatigue alert", cadence: "Daily, 07:00", channels: "Slack", owner: "Creative ops", status: "Active", recipients: 6, deliveries: 42 },
  { name: "Spend pacing vs budget", cadence: "Every 6 hours", channels: "Email", owner: "Media buying", status: "Active", recipients: 4, deliveries: 56 },
  { name: "Monthly board summary", cadence: "1st of month", channels: "Email · PDF", owner: "Leadership", status: "Paused", recipients: 8, deliveries: 8 },
  { name: "Search terms mining", cadence: "Every Friday", channels: "Sheets export", owner: "SEM", status: "Active", recipients: 3, deliveries: 10 },
];

export const attribution = [
  { model: "Last click", meta: 42, google: 58 },
  { model: "First click", meta: 61, google: 39 },
  { model: "Linear", meta: 51, google: 49 },
  { model: "Data-driven", meta: 47, google: 53 },
];

export const defaultSettings = {
  currency: "USD",
  timezone: "America/New_York",
  dateRange: "last_14_days",
  language: "en-US",
  monthlyBudget: 120000,
  billing: {
    plan: "Adspective Business",
    paymentMethod: "Visa ···· 4242",
    billingEmail: "finance@northstar.co",
  },
  linkedAccounts: {
    meta: { connected: true, accountId: "act_184290331", name: "Northstar — Meta BM" },
    google: { connected: true, accountId: "123-456-7890", name: "Northstar — Google Ads" },
  },
  notifications: {
    inApp: true,
    email: true,
    slack: true,
    weeklyDigest: true,
    spendAlerts: true,
    fatigueAlerts: true,
    policyAlerts: true,
  },
  security: {
    twoFactorEnabled: false,
  },
  preferences: {
    compactNumbers: true,
    defaultPlatform: "all",
  },
};

export function defaultProfile(overrides = {}) {
  return {
    name: "Casey Stone",
    title: "Growth lead",
    organization: "Northstar Commerce",
    phone: "+1 (415) 555-0198",
    timezone: "America/New_York",
    language: "English (US)",
    initials: "CS",
    bio: "Owns paid social and search performance across Meta and Google Ads.",
    ...overrides,
  };
}

export function defaultNotifications() {
  const hoursAgo = (h) => new Date(Date.now() - h * 3600_000);
  return [
    {
      type: "budget",
      title: "Budget pacing at 72%",
      body: "You have used $86,400 of the $120,000 monthly budget. Delivery may slow after 85%.",
      href: "/settings",
      read: false,
      createdAt: hoursAgo(2),
    },
    {
      type: "creative",
      title: "Creative fatigue on Catalog Carousel v3",
      body: "Fatigue score is 71. CTR dropped 18% vs last week. Consider rotating a new asset.",
      href: "/creatives",
      read: false,
      createdAt: hoursAgo(5),
    },
    {
      type: "campaign",
      title: "Lookalike 1% — Video is in learning",
      body: "Meta needs more conversions before exiting the learning phase. Avoid edits for 48 hours.",
      href: "/campaigns",
      read: false,
      createdAt: hoursAgo(9),
    },
    {
      type: "report",
      title: "Weekly performance digest is ready",
      body: "Spend $78,430 · ROAS 4.58x · 6,512 conversions for Aug 1–14.",
      href: "/reports",
      read: true,
      createdAt: hoursAgo(26),
    },
    {
      type: "policy",
      title: "Google Ads policy check passed",
      body: "Brand Search Exact and PMax — Full Catalog have no active policy issues.",
      href: "/campaigns",
      read: true,
      createdAt: hoursAgo(30),
    },
    {
      type: "account",
      title: "Meta billing threshold updated",
      body: "Your Meta payment threshold moved to $2,500. No action needed.",
      href: "/settings",
      read: true,
      createdAt: hoursAgo(54),
    },
  ];
}
