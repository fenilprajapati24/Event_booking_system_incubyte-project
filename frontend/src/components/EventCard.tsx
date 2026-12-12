import { useState } from "react";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { EventItem } from "../types";

export default function EventCard({ event, onBook }: { event: EventItem; onBook: (event: EventItem, tickets: number) => void }) {
  const [tickets, setTickets] = useState("1");
  const started = new Date(event.dateTime).getTime() <= Date.now();
  const quantity = Number(tickets);
  const validQuantity = Number.isInteger(quantity) && quantity >= 1 && quantity <= event.seatsAvailable;

  return <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className="flex h-36 items-end justify-between bg-gradient-to-br from-indigo-600 via-violet-500 to-fuchsia-400 p-5">
      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">{event.category}</span>
      <span className="rounded-lg bg-slate-950/25 px-3 py-1 text-xs font-bold text-white">{event.eventCode}</span>
    </div>
    <div className="p-5">
      <div className="mb-2 flex items-start justify-between gap-3"><h3 className="text-lg font-bold leading-snug">{event.name}</h3><span className="whitespace-nowrap rounded-lg bg-indigo-50 px-2 py-1 text-sm font-bold text-brand">₹{event.ticketPrice.toLocaleString("en-IN")}</span></div>
      <p className="mb-2 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15}/> {event.venue}</p>
      <p className="mb-2 flex items-center gap-2 text-sm text-slate-500"><CalendarDays size={15}/> {new Date(event.dateTime).toLocaleString()}</p>
      <p className="mb-4 flex items-center gap-2 text-sm text-slate-500"><Ticket size={15}/> {event.seatsAvailable} seats available</p>
      {event.description && <p className="mb-4 line-clamp-2 text-sm text-slate-500">{event.description}</p>}
      <label className="mb-2 block text-sm font-semibold text-slate-700">Tickets to book
        <input aria-label={`Tickets for ${event.name}`} type="number" min="1" max={event.seatsAvailable} step="1" value={tickets} onChange={e=>setTickets(e.target.value)} className="field mt-1" disabled={started || event.seatsAvailable < 1}/>
      </label>
      <p className="mb-3 text-sm font-semibold text-slate-600">Total: ₹{validQuantity ? (quantity * event.ticketPrice).toLocaleString("en-IN") : "—"}</p>
      <button disabled={started || event.seatsAvailable < 1 || !validQuantity} onClick={() => onBook(event, quantity)} className="w-full rounded-xl bg-brand py-3 text-sm font-bold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300">{started ? "Event started" : event.seatsAvailable < 1 ? "Sold out" : !validQuantity ? "Enter valid ticket count" : "Confirm booking"}</button>
    </div>
  </article>;
}
