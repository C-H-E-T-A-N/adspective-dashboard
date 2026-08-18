import express from "express";
import bcrypt from "bcryptjs";
import { User, publicUser } from "../models.js";
import { provisionUser } from "../seed.js";
import { requireAuth, signToken } from "../auth.js";

export const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const name = String(req.body?.name || email.split("@")[0]);
  if (!email || password.length < 6) {
    return res.status(400).json({ error: "Email and a 6+ character password are required" });
  }
  if (await User.findOne({ email })) {
    return res.status(409).json({ error: "An account with this email already exists" });
  }
  const user = await provisionUser({ email, password, name });
  res.json({ token: signToken(user._id), user: publicUser(user) });
});

authRouter.post("/login", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json({ token: signToken(user._id), user: publicUser(user) });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  res.json({ user: publicUser(req.user) });
});
