import jwt from "jsonwebtoken";
import { User } from "./models.js";

export function signToken(userId) {
  const secret = process.env.JWT_SECRET || "adspective-dev-secret";
  return jwt.sign({ sub: String(userId) }, secret, { expiresIn: "7d" });
}

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: "Sign in required" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "adspective-dev-secret");
    const user = await User.findById(payload.sub);
    if (!user) return res.status(401).json({ error: "Account not found" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "Session expired" });
  }
}
