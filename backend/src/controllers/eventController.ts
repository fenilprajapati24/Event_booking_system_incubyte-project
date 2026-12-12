import { Response } from "express";
import Event from "../models/Event";
import Booking from "../models/Booking";
import { AuthRequest } from "../middleware/authMiddleware";


export async function listEvents(_req: AuthRequest, res: Response) {
  const events = await Event.find({ dateTime: { $gt: new Date() } }).sort({ dateTime: 1 });
  res.json({ events });
}

export async function searchEvents(req: AuthRequest, res: Response) {
  const { name, venue, category, from, to, minPrice, maxPrice } = req.query;
  const filter: Record<string, any> = { dateTime: { $gt: new Date() } };
  if (name) filter.name = { $regex: String(name), $options: "i" };
  if (venue) filter.venue = { $regex: String(venue), $options: "i" };
  if (category) filter.category = String(category).toLowerCase();
  if (from || to) {
    const fromDate = from ? new Date(String(from)) : undefined;
    const toDate = to ? new Date(String(to)) : undefined;
    if ((fromDate && Number.isNaN(fromDate.getTime())) || (toDate && Number.isNaN(toDate.getTime()))) {
      return res.status(400).json({ message: "Invalid date range." });
    }
    filter.dateTime = { $gt: new Date(), ...(fromDate ? { $gte: fromDate } : {}), ...(toDate ? { $lte: toDate } : {}) };
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.ticketPrice = {};
    if (minPrice !== undefined) filter.ticketPrice.$gte = Number(minPrice);
    if (maxPrice !== undefined) filter.ticketPrice.$lte = Number(maxPrice);
    if (Object.values(filter.ticketPrice).some((v: any) => !Number.isFinite(v) || v < 0)) {
      return res.status(400).json({ message: "Price range must contain valid non-negative numbers." });
    }
  }
  res.json({ events: await Event.find(filter).sort({ dateTime: 1 }) });
}

export async function createEvent(req: AuthRequest, res: Response) {
  const { eventCode, name, venue, category, dateTime, ticketPrice, seatsAvailable, description } = req.body;
  if (!eventCode || !name || !venue || !category || !dateTime || ticketPrice === undefined || seatsAvailable === undefined) {
    return res.status(400).json({ message: "Event code, name, venue, category, date/time, ticket price and seats are required." });
  }
  const date = new Date(dateTime);
  if (Number.isNaN(date.getTime()) || date <= new Date()) return res.status(400).json({ message: "New events must have a valid future date and time." });
  const price = Number(ticketPrice);
  const seats = Number(seatsAvailable);
  if (!Number.isFinite(price) || price < 0) return res.status(400).json({ message: "Ticket price must be zero or greater." });
  if (!Number.isInteger(seats) || seats < 0) return res.status(400).json({ message: "Seats available must be a non-negative whole number." });
  const code = String(eventCode).trim().toUpperCase();
  if (!code) return res.status(400).json({ message: "Event code is required." });
  if (await Event.exists({ eventCode: code })) return res.status(409).json({ message: `Event code '${code}' already exists. Please use a unique event code.` });
  const event = await Event.create({ eventCode: code, name, venue, category, dateTime: date, ticketPrice: price, seatsAvailable: seats, description });
  res.status(201).json({ event });
}

export async function updateEvent(req: AuthRequest, res: Response) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found." });
  const updates: Record<string, unknown> = {};
  for (const field of ["eventCode", "name", "venue", "category", "dateTime", "ticketPrice", "seatsAvailable", "description"]) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }
  if (updates.eventCode !== undefined) {
    updates.eventCode = String(updates.eventCode).trim().toUpperCase();
    if (!updates.eventCode) return res.status(400).json({ message: "Event code is required." });
    if (await Event.exists({ eventCode: updates.eventCode, _id: { $ne: event._id } })) {
      return res.status(409).json({ message: `Event code '${updates.eventCode}' already exists. Please use a unique event code.` });
    }
  }
  if (updates.dateTime !== undefined) {
    const date = new Date(String(updates.dateTime));
    if (Number.isNaN(date.getTime()) || date <= new Date()) return res.status(400).json({ message: "Event date and time must be in the future." });
    updates.dateTime = date;
  }
  if (updates.ticketPrice !== undefined && (!Number.isFinite(Number(updates.ticketPrice)) || Number(updates.ticketPrice) < 0)) {
    return res.status(400).json({ message: "Ticket price must be zero or greater." });
  }
  if (updates.ticketPrice !== undefined) updates.ticketPrice = Number(updates.ticketPrice);
  if (updates.seatsAvailable !== undefined) {
    const seats = Number(updates.seatsAvailable);
    if (!Number.isInteger(seats) || seats < 0) return res.status(400).json({ message: "Seats available must be a non-negative whole number." });
    updates.seatsAvailable = seats;
  }
  const updatedEvent = await Event.findByIdAndUpdate(event._id, { $set: updates }, { new: true, runValidators: true });
  res.json({ event: updatedEvent });
}

export async function deleteEvent(req: AuthRequest, res: Response) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found." });
  const active = await Booking.exists({ event: event._id, status: "confirmed" });
  if (active) return res.status(409).json({ message: "Cannot delete an event with confirmed bookings." });
  await event.deleteOne();
  res.json({ message: "Event deleted successfully." });
}

export async function addSeats(req: AuthRequest, res: Response) {
  const seats = Number(req.body.seats);
  if (!Number.isInteger(seats) || seats < 1) return res.status(400).json({ message: "Seats must be a whole number of at least 1." });
  const event = await Event.findOneAndUpdate({ _id: req.params.id, dateTime: { $gt: new Date() } }, { $inc: { seatsAvailable: seats } }, { new: true });
  if (!event) return res.status(404).json({ message: "Upcoming event not found." });
  res.json({ message: `${seats} seats added successfully.`, event });
}
