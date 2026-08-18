import bcrypt from "bcryptjs";
import {
  Campaign,
  Creative,
  Report,
  Analytics,
  User,
  Notification,
} from "./models.js";
import {
  campaigns,
  creatives,
  reportPresets,
  performanceSeries,
  platformSplit,
  funnel,
  audienceByAge,
  audienceByDevice,
  geoRows,
  hourlyEngagement,
  attribution,
  defaultSettings,
  defaultProfile,
  defaultNotifications,
} from "./data/seed-data.js";

const DEMO_EMAIL = "cs@adspective.io";
const DEMO_PASSWORD = "demo1234";

export async function seedIfEmpty() {
  if ((await Campaign.countDocuments()) === 0) {
    await Campaign.insertMany(campaigns);
  }
  if ((await Creative.countDocuments()) === 0) {
    await Creative.insertMany(creatives);
  }
  if ((await Report.countDocuments()) === 0) {
    await Report.insertMany(reportPresets);
  }
  if ((await Analytics.countDocuments()) === 0) {
    await Analytics.create({
      key: "dashboard",
      performanceSeries,
      platformSplit,
      funnel,
      audienceByAge,
      audienceByDevice,
      geoRows,
      hourlyEngagement,
      attribution,
      reportMetrics: {
        recipients: 28,
        deliveriesThisMonth: 164,
        failedDeliveries: 1,
        avgOrderValue: 55.1,
      },
    });
  }

  let user = await User.findOne({ email: DEMO_EMAIL });
  if (!user) {
    user = await User.create({
      email: DEMO_EMAIL,
      passwordHash: await bcrypt.hash(DEMO_PASSWORD, 10),
      profile: defaultProfile(),
      settings: defaultSettings,
    });
  }
  if ((await Notification.countDocuments({ userId: user._id })) === 0) {
    await Notification.insertMany(
      defaultNotifications().map((n) => ({ ...n, userId: user._id })),
    );
  }

  return { demoEmail: DEMO_EMAIL, demoPassword: DEMO_PASSWORD };
}

export async function provisionUser({ email, password, name }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const user = await User.create({
    email,
    passwordHash: await bcrypt.hash(password, 10),
    profile: defaultProfile({ name, initials }),
    settings: defaultSettings,
  });
  await Notification.insertMany(
    defaultNotifications().map((n) => ({ ...n, userId: user._id, read: false })),
  );
  return user;
}
