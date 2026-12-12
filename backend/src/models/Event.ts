import mongoose, { Document, Schema } from "mongoose";

export const EVENT_CATEGORIES = ["concert", "conference", "sports", "theatre", "workshop", "other"] as const;
export interface IEvent extends Document {
  eventCode: string;
  name: string;
  venue: string;
  category: typeof EVENT_CATEGORIES[number];
  dateTime: Date;
  ticketPrice: number;
  seatsAvailable: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>({
  eventCode: { type: String, required: true, unique: true, uppercase: true, trim: true, minlength: 2, maxlength: 30 },
  name: { type: String, required: true, trim: true, maxlength: 150 },
  venue: { type: String, required: true, trim: true, maxlength: 200 },
  category: { type: String, enum: EVENT_CATEGORIES, required: true },
  dateTime: { type: Date, required: true },
  ticketPrice: { type: Number, required: true, min: 0 },
  seatsAvailable: { type: Number, required: true, min: 0, validate: { validator: Number.isInteger, message: "Seats available must be a whole number." } },
  description: { type: String, trim: true, maxlength: 2000 }
}, { timestamps: true });

eventSchema.index({ dateTime: 1 });
eventSchema.index({ name: "text", venue: "text", category: "text" });
export default mongoose.model<IEvent>("Event", eventSchema);
