import app from "../server/app.js";
import { connectMongo } from "../server/db.js";
import { seedIfEmpty } from "../server/seed.js";

const ready = connectMongo().then(() => seedIfEmpty());

export default async function handler(req, res) {
  await ready;
  return app(req, res);
}
