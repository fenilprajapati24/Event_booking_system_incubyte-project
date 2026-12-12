import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";

export interface AuthRequest extends Request {
  user?: { id: string; role: "user" | "admin"; name: string; email: string };
}

export async function protect(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authentication required. Please log in." });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not configured");
    const decoded = jwt.verify(header.slice(7), secret) as jwt.JwtPayload;
    const user = await User.findById(decoded.sub).select("_id name email role");
    if (!user) return res.status(401).json({ message: "User no longer exists." });
    req.user = { id: user.id, role: user.role, name: user.name, email: user.email };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

export function adminOnly(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Admin access required." });
  next();
}
