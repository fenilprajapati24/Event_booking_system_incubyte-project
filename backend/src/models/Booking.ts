// import mongoose, { Document, Schema, Types } from "mongoose";

// export interface IBooking extends Document {
//   user: Types.ObjectId;
//   event: Types.ObjectId;
//   tickets: number;
//   totalPrice: number;
//   ticketPrice: number;
//   bookedAt: Date;
//   status: "confirmed" | "cancelled";
// }

// const bookingSchema = new Schema<IBooking>({
//   user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
//   event: { type: Schema.Types.ObjectId, ref: "Event", required: true },
//   tickets: { type: Number, required: true, min: 1, validate: Number.isInteger },
//   ticketPrice: { type: Number, required: true, min: 0 },
//   totalPrice: { type: Number, required: true, min: 0 },
//   bookedAt: { type: Date, default: Date.now },
//   status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" }
// }, { timestamps: true });

// bookingSchema.index({ user: 1, bookedAt: -1 });
// export default mongoose.model<IBooking>("Booking", bookingSchema);


import mongoose, {
  Document,
  Schema,
  Types
} from "mongoose";

export interface IBooking extends Document {
  user: Types.ObjectId;
  event: Types.ObjectId;
  tickets: number;
  totalPrice: number;
  ticketPrice: number;
  bookedAt: Date;
  status: "confirmed" | "cancelled";
}

const bookingSchema = new Schema<IBooking>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    event: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },

    tickets: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger
    },

    ticketPrice: {
      type: Number,
      required: true,
      min: 0
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0
    },

    bookedAt: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed"
    }
  },
  {
    timestamps: true
  }
);

bookingSchema.index({
  user: 1,
  bookedAt: -1
});

export default mongoose.model<IBooking>(
  "Booking",
  bookingSchema
);


