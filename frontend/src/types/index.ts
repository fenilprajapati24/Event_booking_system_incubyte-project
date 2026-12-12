export type Role = "user" | "admin";
export interface User { id: string; name: string; email: string; role: Role; }
export interface EventItem {
  _id: string; eventCode: string; name: string; venue: string; category: string;
  dateTime: string; ticketPrice: number; seatsAvailable: number; description?: string;
}
export interface Booking {
  _id: string; tickets: number; totalPrice: number; ticketPrice: number; bookedAt: string;
  status: "confirmed" | "cancelled";
  event?: Pick<EventItem, "_id" | "eventCode" | "name" | "venue" | "category" | "dateTime" | "seatsAvailable">;
}
