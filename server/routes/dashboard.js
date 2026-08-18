import { Campaign, Creative, Report, Analytics } from "../models.js";

function money(n) {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export async function getOverview(_req, res) {
  const [analytics, campaigns] = await Promise.all([
    Analytics.findOne({ key: "dashboard" }).lean(),
    Campaign.find().lean(),
  ]);
  const series = analytics?.performanceSeries ?? [];
  const spend = series.reduce((s, d) => s + d.spend, 0);
  const revenue = series.reduce((s, d) => s + d.revenue, 0);
  const conversions = series.reduce((s, d) => s + d.conversions, 0);
  const roas = spend ? revenue / spend : 0;
  const cpr = conversions ? spend / conversions : 0;
  const topCampaigns = [...campaigns].sort((a, b) => b.roas - a.roas).slice(0, 6);

  res.json({
    periodLabel: "All connected ad accounts · Aug 1 – Aug 14, 2026",
    metrics: [
      { label: "Ad spend", value: money(spend), delta: 12.4, hint: "vs $69.8k prior period", series: [4, 5, 5, 7, 8, 9, 11] },
      { label: "Revenue", value: money(revenue), delta: 18.9, hint: "Blended across platforms", tone: "violet", series: [3, 5, 6, 7, 9, 11, 13] },
      { label: "ROAS", value: `${roas.toFixed(2)}x`, delta: 5.7, hint: "Target 4.0x", tone: "green", series: [6, 6, 7, 7, 8, 8, 9] },
      { label: "Cost per result", value: `$${cpr.toFixed(2)}`, delta: -6.3, hint: "Lower is better", tone: "amber", series: [9, 8, 8, 7, 6, 6, 5] },
    ],
    performanceSeries: series,
    platformSplit: analytics?.platformSplit ?? [],
    funnel: analytics?.funnel ?? [],
    topCampaigns,
  });
}

export async function getCampaigns(req, res) {
  const platform = String(req.query.platform || "all");
  const q = String(req.query.q || "").toLowerCase();
  const all = await Campaign.find().lean();
  const rows = all.filter(
    (c) =>
      (platform === "all" || c.platform === platform) &&
      c.name.toLowerCase().includes(q),
  );
  const active = all.filter((c) => c.status === "Active").length;
  const learning = all.filter((c) => c.status === "Learning").length;
  const impressions = all.reduce((s, c) => s + c.impressions, 0);
  const clicks = all.reduce((s, c) => s + c.clicks, 0);
  const spend = all.reduce((s, c) => s + c.spend, 0);
  const conversions = all.reduce((s, c) => s + c.conversions, 0);
  const revenueProxy = all.reduce((s, c) => s + c.spend * c.roas, 0);
  res.json({
    campaigns: rows,
    metrics: [
      { label: "Active campaigns", value: String(active), delta: 2, hint: `${learning} in learning phase` },
      { label: "Avg. CTR", value: `${((clicks / impressions) * 100).toFixed(2)}%`, delta: 8.1, tone: "violet" },
      { label: "Avg. CPC", value: `$${(spend / clicks).toFixed(2)}`, delta: -4.2, tone: "amber" },
      { label: "Blended ROAS", value: `${(revenueProxy / spend).toFixed(2)}x`, delta: 5.7, tone: "green" },
    ],
  });
}

export async function getAudience(_req, res) {
  const analytics = await Analytics.findOne({ key: "dashboard" }).lean();
  res.json({
    metrics: [
      { label: "Reached users", value: "447.4k", delta: 9.8 },
      { label: "New vs returning", value: "68 / 32", delta: 3.1, tone: "violet", hint: "% split" },
      { label: "Avg. frequency", value: "2.7", delta: -2.4, tone: "amber", hint: "Impressions per user" },
      { label: "Engaged rate", value: "41.2%", delta: 6.6, tone: "green" },
    ],
    audienceByAge: analytics?.audienceByAge ?? [],
    audienceByDevice: analytics?.audienceByDevice ?? [],
    geoRows: analytics?.geoRows ?? [],
    hourlyEngagement: analytics?.hourlyEngagement ?? [],
  });
}

export async function getCreatives(_req, res) {
  const creatives = await Creative.find().lean();
  const best = [...creatives].sort((a, b) => b.ctr - a.ctr)[0];
  const avgCpa = creatives.reduce((s, c) => s + c.cpa, 0) / (creatives.length || 1);
  const fatigued = creatives.filter((c) => c.fatigue > 60).length;
  res.json({
    creatives,
    metrics: [
      { label: "Live creatives", value: String(creatives.length * 4), delta: 4 },
      { label: "Best CTR", value: `${best?.ctr ?? 0}%`, delta: 12.2, tone: "violet", hint: best?.name },
      { label: "Avg. CPA", value: `$${avgCpa.toFixed(2)}`, delta: -5.4, tone: "amber" },
      { label: "Fatigued assets", value: String(fatigued), delta: -1, tone: "green", hint: "Fatigue score > 60" },
    ],
  });
}

export async function getReports(_req, res) {
  const [reports, analytics] = await Promise.all([
    Report.find().lean(),
    Analytics.findOne({ key: "dashboard" }).lean(),
  ]);
  const series = analytics?.performanceSeries ?? [];
  const spend = series.reduce((s, d) => s + d.spend, 0);
  const revenue = series.reduce((s, d) => s + d.revenue, 0);
  const conversions = series.reduce((s, d) => s + d.conversions, 0);
  const rm = analytics?.reportMetrics ?? {};
  res.json({
    reports,
    attribution: analytics?.attribution ?? [],
    performanceSeries: series,
    metrics: [
      { label: "Scheduled reports", value: String(reports.length), delta: 1 },
      { label: "Recipients", value: String(rm.recipients ?? 0), delta: 12, tone: "violet" },
      { label: "Deliveries this month", value: String(rm.deliveriesThisMonth ?? 0), delta: 7.5, tone: "amber" },
      { label: "Failed deliveries", value: String(rm.failedDeliveries ?? 0), delta: -2, tone: "green" },
    ],
    totals: [
      { label: "Total spend", value: money(spend) },
      { label: "Total revenue", value: money(revenue) },
      { label: "Conversions", value: conversions.toLocaleString("en-US") },
      { label: "Avg. order value", value: `$${(rm.avgOrderValue ?? 0).toFixed(2)}` },
    ],
  });
}
