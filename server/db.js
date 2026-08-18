import mongoose from "mongoose";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let connecting;

export async function connectMongo({ allowMemory = false } = {}) {
  if (mongoose.connection.readyState === 1) return;
  if (connecting) return connecting;

  connecting = (async () => {
    const uri = process.env.MONGODB_URI;
    if (uri) {
      await mongoose.connect(uri);
      console.log("Connected to MongoDB");
      return;
    }
    if (!allowMemory) {
      throw new Error("MONGODB_URI is required in production");
    }
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const localDbPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".mongo-data");
    fs.mkdirSync(localDbPath, { recursive: true });
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/adspective", {
        serverSelectionTimeoutMS: 2000,
      });
      console.log("Connected to local MongoDB");
      return;
    } catch {
      // fall through to embedded MongoDB
    }
    const mem = await MongoMemoryServer.create({
      instance: { dbName: "adspective", dbPath: localDbPath, storageEngine: "wiredTiger" },
    });
    await mongoose.connect(mem.getUri("adspective"));
    console.log("Using local MongoDB files in .mongo-data");
  })();

  return connecting;
}
