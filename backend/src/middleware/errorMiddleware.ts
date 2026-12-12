import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "value";
    const label = field === "eventCode" ? "Event code" : field;
    return res.status(409).json({ message: `${label} '${err.keyValue?.[field] ?? ""}' already exists. Please use a unique value.` });
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ message: Object.values(err.errors).map((error: any) => error.message).join(", ") });
  }
  if (err instanceof mongoose.Error.CastError) return res.status(400).json({ message: "Invalid resource ID." });
  const status = err.statusCode || 500;
  res.status(status).json({ message: err.message || "Internal server error." });
}
