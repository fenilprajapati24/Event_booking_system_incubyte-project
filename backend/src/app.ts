// import "express-async-errors";
// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// import rateLimit from "express-rate-limit";
// import authRoutes from "./routes/authRoutes";
// import eventRoutes from "./routes/eventRoutes";
// import bookingRoutes from "./routes/bookingRoutes";
// import { errorHandler, notFound } from "./middleware/errorMiddleware";

// const app = express();
// app.use(helmet());
// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173",
//       "http://localhost:5174",
//     ],
//     credentials: true,
//   })
// );
// app.use(express.json({ limit: "1mb" }));
// app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), authRoutes);
// app.use("/api/events", eventRoutes);
// app.use("/api/bookings", bookingRoutes);
// app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "event-booking-api" }));
// app.use(notFound);
// app.use(errorHandler);
// export default app;




import "express-async-errors";
import express from "express";
import cors from "cors";

// Import routes
import authRoutes from "./routes/authRoutes";
import eventRoutes from "./routes/eventRoutes";
import bookingRoutes from "./routes/bookingRoutes";
import { errorHandler, notFound } from "./middleware/errorMiddleware";

const app = express();

// CORS configuration
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Booking API is running",
  });
});
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "event-booking-api" });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
