// import { Router } from "express";
// import { cancelBooking, myBookings } from "../controllers/bookingController";
// import { protect } from "../middleware/authMiddleware";
// const router = Router();
// router.get("/me", protect, myBookings);
// router.post("/:id/cancel", protect, cancelBooking);
// export default router;

import { Router } from "express";

import {
  bookEvent,
  cancelBooking,
  myBookings
} from "../controllers/bookingController";

import { protect } from "../middleware/authMiddleware";

const router = Router();

// Get logged-in user's bookings
router.get("/me", protect, myBookings);

// Book an event
router.post("/:id/book", protect, bookEvent);

// Cancel a booking
router.post("/:id/cancel", protect, cancelBooking);

export default router;