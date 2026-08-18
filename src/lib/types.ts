export type Platform = "meta" | "google";

export type Metric = {
  label: string;
  value: string;
  delta: number;
  hint?: string;
  tone?: "primary" | "violet" | "amber" | "green";
  series?: number[];
};

export type Campaign = {
  id: string;
  name: string;
  platform: Platform;
  objective: string;
  status: string;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  roas: number;
  trend: number[];
};

export type Creative = {
  id: string;
  name: string;
  platform: Platform;
  format: string;
  thumb: string;
  spend: number;
  ctr: number;
  cpa: number;
  roas: number;
  fatigue: number;
};

export type NotificationItem = {
  _id: string;
  type: string;
  title: string;
  body: string;
  href: string;
  read: boolean;
  createdAt: string;
};

export type Profile = {
  name: string;
  title: string;
  organization: string;
  phone: string;
  timezone: string;
  language: string;
  initials: string;
  bio: string;
};

export type LinkedAccount = {
  connected: boolean;
  accountId: string;
  name: string;
};

export type Settings = {
  currency: string;
  timezone: string;
  dateRange: string;
  language: string;
  monthlyBudget: number;
  billing: {
    plan: string;
    paymentMethod: string;
    billingEmail: string;
  };
  linkedAccounts: {
    meta: LinkedAccount;
    google: LinkedAccount;
  };
  notifications: {
    inApp: boolean;
    email: boolean;
    slack: boolean;
    weeklyDigest: boolean;
    spendAlerts: boolean;
    fatigueAlerts: boolean;
    policyAlerts: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
  };
  preferences: {
    compactNumbers: boolean;
    defaultPlatform: string;
  };
};

export type SessionUser = {
  id: string;
  email: string;
  profile: Profile;
  settings: Settings;
};

export const formatCurrency = (n: number) =>
  `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const formatCompact = (n: number) =>
  Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
