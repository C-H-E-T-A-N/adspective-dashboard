import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: String,
    platform: String,
    objective: String,
    status: String,
    spend: Number,
    impressions: Number,
    clicks: Number,
    conversions: Number,
    roas: Number,
    trend: [Number],
  },
  { timestamps: true },
);

const creativeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: String,
    platform: String,
    format: String,
    thumb: String,
    spend: Number,
    ctr: Number,
    cpa: Number,
    roas: Number,
    fatigue: Number,
  },
  { timestamps: true },
);

const reportSchema = new mongoose.Schema(
  {
    name: String,
    cadence: String,
    channels: String,
    owner: String,
    status: String,
    recipients: Number,
    deliveries: Number,
  },
  { timestamps: true },
);

const analyticsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    performanceSeries: [mongoose.Schema.Types.Mixed],
    platformSplit: [mongoose.Schema.Types.Mixed],
    funnel: [mongoose.Schema.Types.Mixed],
    audienceByAge: [mongoose.Schema.Types.Mixed],
    audienceByDevice: [mongoose.Schema.Types.Mixed],
    geoRows: [mongoose.Schema.Types.Mixed],
    hourlyEngagement: [mongoose.Schema.Types.Mixed],
    attribution: [mongoose.Schema.Types.Mixed],
    reportMetrics: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true },
);

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    profile: mongoose.Schema.Types.Mixed,
    settings: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true },
);

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    type: String,
    title: String,
    body: String,
    href: String,
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false },
);

export const Campaign = mongoose.model("Campaign", campaignSchema);
export const Creative = mongoose.model("Creative", creativeSchema);
export const Report = mongoose.model("Report", reportSchema);
export const Analytics = mongoose.model("Analytics", analyticsSchema);
export const User = mongoose.model("User", userSchema);
export const Notification = mongoose.model("Notification", notificationSchema);

export function publicUser(user) {
  return {
    id: String(user._id),
    email: user.email,
    profile: user.profile,
    settings: user.settings,
  };
}
