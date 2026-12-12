import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { Booking } from "../types";

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  async function load() {
    try {
      const { data } = await api.get("/bookings/me");
      setBookings(data.bookings);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Could not load bookings");
    } finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);

  async function cancel(id: string) {
    if (!window.confirm("Cancel this booking? Its tickets will be returned to available seats.")) return;
    setCancellingId(id);
    try {
      const { data } = await api.post(`/bookings/${id}/cancel`);
      toast.success(data.message || "Booking cancelled and seats restored.");
      await load();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Cancellation failed");
    } finally { setCancellingId(null); }
  }

  return <main className="mx-auto max-w-5xl px-5 py-10">
    <h1 className="text-3xl font-black">My bookings</h1>
    <p className="mb-8 mt-2 text-slate-500">Your ticket history, booking totals and cancellation status.</p>
    {loading ? <p>Loading bookings...</p> : bookings.length ? <div className="space-y-4">{bookings.map(booking => {
      const eventStarted = !booking.event || new Date(booking.event.dateTime).getTime() <= Date.now();
      const canCancel = booking.status === "confirmed" && !eventStarted;
      return <article key={booking._id} className="rounded-2xl border bg-white p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold">{booking.event?.name || "Event unavailable"}</h2><span className={`rounded-full px-2 py-1 text-xs font-bold ${booking.status === "confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{booking.status}</span></div>
            <p className="text-sm text-slate-500">{booking.event?.eventCode} · {booking.event?.venue}</p>
            <p className="mt-1 text-sm text-slate-500">Event: {booking.event ? new Date(booking.event.dateTime).toLocaleString() : "Unavailable"}</p>
            {booking.event && <p className="mt-1 text-sm text-slate-500">{booking.event.seatsAvailable} seats currently available</p>}
          </div>
          <div className="text-left sm:text-right"><p className="text-xl font-black text-brand">₹{booking.totalPrice.toLocaleString("en-IN")}</p><p className="text-xs text-slate-500">Total paid / payable snapshot</p></div>
        </div>
        <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
          <p><span className="text-slate-500">Tickets</span><br/><strong>{booking.tickets}</strong></p>
          <p><span className="text-slate-500">Price per ticket at booking</span><br/><strong>₹{booking.ticketPrice.toLocaleString("en-IN")}</strong></p>
          <p><span className="text-slate-500">Booked on</span><br/><strong>{new Date(booking.bookedAt).toLocaleString()}</strong></p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">{booking.status === "cancelled" ? "This booking is cancelled; tickets were restored once." : eventStarted ? "Cancellation is closed because the event has started." : "You can cancel this booking before the event starts."}</p>
          {canCancel && <button disabled={cancellingId === booking._id} onClick={() => void cancel(booking._id)} className="rounded-xl border border-rose-200 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 disabled:opacity-50">{cancellingId === booking._id ? "Cancelling..." : "Cancel booking"}</button>}
        </div>
      </article>;
    })}</div> : <div className="rounded-2xl border border-dashed bg-white py-16 text-center text-slate-500">You haven't made any bookings yet. Browse upcoming events to book your first ticket.</div>}
  </main>;
}
