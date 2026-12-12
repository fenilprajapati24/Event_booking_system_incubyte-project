// import { Response } from "express";
// import mongoose from "mongoose";
// import Event from "../models/Event";
// import Booking from "../models/Booking";
// import { AuthRequest } from "../middleware/authMiddleware";

// const businessError = (message: string, statusCode: number) => Object.assign(new Error(message), { statusCode });
// const replicaSetRequired = "Bookings and cancellations require MongoDB replica set support. Configure MongoDB as rs0 and set replicaSet=rs0 in MONGODB_URI.";

// function rethrowTransactionError(error: unknown): never {
//   if (error instanceof mongoose.mongo.MongoServerError && error.code === 20) {
//     throw businessError(replicaSetRequired, 503);
//   }
//   throw error;
// }

// export async function bookEvent(req: AuthRequest, res: Response) {
//   const tickets = req.body.tickets;
//   if (typeof tickets !== "number" || !Number.isInteger(tickets) || tickets < 1) {
//     return res.status(400).json({ message: "Ticket count must be a whole number of at least 1." });
//   }

//   const session = await mongoose.startSession();
//   try {
//     let booking: any;
//     await session.withTransaction(async () => {
//       const now = new Date();
//       const event = await Event.findOneAndUpdate(
//         { _id: req.params.id, dateTime: { $gt: now }, seatsAvailable: { $gte: tickets } },
//         { $inc: { seatsAvailable: -tickets } },
//         { new: true, session }
//       );
//       if (!event) {
//         const existing = await Event.findById(req.params.id).session(session);
//         if (!existing) throw businessError("Event not found.", 404);
//         if (existing.dateTime <= now) throw businessError("This event has already started or passed. Booking is closed.", 400);
//         throw businessError(`Not enough seats. Only ${existing.seatsAvailable} seat(s) are available.`, 409);
//       }
//       const ticketPriceAtBooking = event.ticketPrice;
//       const [created] = await Booking.create([{
//         user: req.user!.id,
//         event: event._id,
//         tickets,
//         ticketPrice: ticketPriceAtBooking,
//         totalPrice: ticketPriceAtBooking * tickets,
//         bookedAt: now,
//         status: "confirmed"
//       }], { session });
//       booking = created;
//     });
//     res.status(201).json({ message: "Booking confirmed.", booking });
//   } catch (error) {
//     rethrowTransactionError(error);
//   } finally {
//     await session.endSession();
//   }
// }

// export async function myBookings(req: AuthRequest, res: Response) {
//   const bookings = await Booking.find({ user: req.user!.id })
//     .populate("event", "eventCode name venue category dateTime")
//     .sort({ bookedAt: -1 });
//   res.json({ bookings });
// }

// export async function cancelBooking(req: AuthRequest, res: Response) {
//   const session = await mongoose.startSession();
//   try {
//     let cancelledBooking: any;
//     await session.withTransaction(async () => {
//       const booking = await Booking.findOne({ _id: req.params.id, user: req.user!.id }).session(session);
//       if (!booking) throw businessError("Booking not found or you do not own this booking.", 404);
//       if (booking.status === "cancelled") throw businessError("This booking has already been cancelled. Tickets cannot be restored twice.", 409);
//       const event = await Event.findById(booking.event).session(session);
//       if (!event) throw businessError("The event no longer exists; contact support.", 409);
//       if (event.dateTime <= new Date()) throw businessError("Cancellation is allowed only before the event starts.", 400);

//       const updated = await Booking.findOneAndUpdate(
//         { _id: booking._id, user: req.user!.id, status: "confirmed" },
//         { $set: { status: "cancelled" } },
//         { new: true, session }
//       );
//       if (!updated) throw businessError("This booking has already been cancelled.", 409);
//       await Event.updateOne({ _id: event._id }, { $inc: { seatsAvailable: booking.tickets } }, { session });
//       cancelledBooking = updated;
//     });
//     res.json({ message: "Booking cancelled. Your tickets have been returned to available seats.", booking: cancelledBooking });
//   } catch (error) {
//     rethrowTransactionError(error);
//   } finally {
//     await session.endSession();
//   }
// }


import { Response } from "express";
import Event from "../models/Event";
import Booking from "../models/Booking";
import { AuthRequest } from "../middleware/authMiddleware";

const businessError = (message: string, statusCode: number) =>
  Object.assign(new Error(message), { statusCode });

function handleError(error: any, res: Response) {
  console.error("Booking Error:", error);

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Something went wrong."
  });
}

// BOOK EVENT
export async function bookEvent(req: AuthRequest, res: Response) {
  let seatsReserved = false;
  let reservedEventId: string | null = null;

  try {
    const tickets = req.body.tickets;

    if (
      typeof tickets !== "number" ||
      !Number.isInteger(tickets) ||
      tickets < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Ticket count must be a whole number of at least 1."
      });
    }

    const now = new Date();

    // Atomically reserve available seats
    const event = await Event.findOneAndUpdate(
      {
        _id: req.params.id,
        dateTime: { $gt: now },
        seatsAvailable: { $gte: tickets }
      },
      {
        $inc: { seatsAvailable: -tickets }
      },
      {
        new: true
      }
    );

    if (!event) {
      const existing = await Event.findById(req.params.id);

      if (!existing) {
        return res.status(404).json({
          success: false,
          message: "Event not found."
        });
      }

      if (existing.dateTime <= now) {
        return res.status(400).json({
          success: false,
          message: "This event has already started or passed. Booking is closed."
        });
      }

      return res.status(409).json({
        success: false,
        message: `Not enough seats. Only ${existing.seatsAvailable} seat(s) are available.`
      });
    }

    seatsReserved = true;
    reservedEventId = event._id.toString();

    const ticketPriceAtBooking = event.ticketPrice;

    // Create booking without transaction
    const booking = await Booking.create({
      user: req.user!.id,
      event: event._id,
      tickets,
      ticketPrice: ticketPriceAtBooking,
      totalPrice: ticketPriceAtBooking * tickets,
      bookedAt: now,
      status: "confirmed"
    });

    // Booking successful
    seatsReserved = false;

    return res.status(201).json({
      success: true,
      message: "Booking confirmed.",
      booking
    });

  } catch (error: any) {

    // Restore seats if booking creation failed
    if (seatsReserved && reservedEventId) {
      try {
        await Event.updateOne(
          { _id: reservedEventId },
          { $inc: { seatsAvailable: req.body.tickets } }
        );
      } catch (rollbackError) {
        console.error("Seat rollback failed:", rollbackError);
      }
    }

    return handleError(error, res);
  }
}


// GET MY BOOKINGS
export async function myBookings(req: AuthRequest, res: Response) {
  try {
    const bookings = await Booking.find({
      user: req.user!.id
    })
      .populate(
        "event",
        "eventCode name venue category dateTime seatsAvailable"
      )
      .sort({ bookedAt: -1 });

    return res.status(200).json({
      success: true,
      bookings
    });

  } catch (error: any) {
    return handleError(error, res);
  }
}


// CANCEL BOOKING
export async function cancelBooking(req: AuthRequest, res: Response) {
  try {
    // Find booking belonging to logged-in user
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user!.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or you do not own this booking."
      });
    }

    if (booking.status === "cancelled") {
      return res.status(409).json({
        success: false,
        message: "This booking has already been cancelled."
      });
    }

    // Find associated event
    const event = await Event.findById(booking.event);

    if (!event) {
      return res.status(409).json({
        success: false,
        message: "The event no longer exists. Please contact support."
      });
    }

    if (event.dateTime <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Cancellation is allowed only before the event starts."
      });
    }

    // Atomically change booking status
    // Only one cancellation request can succeed
    const cancelledBooking = await Booking.findOneAndUpdate(
      {
        _id: booking._id,
        user: req.user!.id,
        status: "confirmed"
      },
      {
        $set: {
          status: "cancelled"
        }
      },
      {
        new: true
      }
    );

    if (!cancelledBooking) {
      return res.status(409).json({
        success: false,
        message: "This booking has already been cancelled."
      });
    }

    try {
      // Return tickets to available seats
      await Event.updateOne(
        { _id: booking.event },
        {
          $inc: {
            seatsAvailable: booking.tickets
          }
        }
      );

    } catch (error) {
      // Restore booking status if seat restoration fails
      await Booking.updateOne(
        {
          _id: booking._id,
          status: "cancelled"
        },
        {
          $set: {
            status: "confirmed"
          }
        }
      );

      throw error;
    }

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully. Your tickets have been returned to available seats.",
      booking: cancelledBooking
    });

  } catch (error: any) {
    return handleError(error, res);
  }
}