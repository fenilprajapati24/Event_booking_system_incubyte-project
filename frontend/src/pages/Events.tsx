import { FormEvent, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { EventItem } from "../types";
import EventCard from "../components/EventCard";

export default function Events() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: "", venue: "", category: "", from: "", to: "", minPrice: "", maxPrice: "" });
  const { user } = useAuth();

  async function load(params?: typeof filters) {
    setLoading(true);
    try {
      const active = params || filters;
      const query = Object.fromEntries(Object.entries(active).filter(([, value]) => value));
      const { data } = await api.get("/events/search", { params: query });
      setEvents(data.events);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Could not load events");
    } finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  function update(key: keyof typeof filters, value: string) { setFilters(old => ({ ...old, [key]: value })); }

  async function book(event: EventItem, tickets: number) {
    if (!user) { toast("Please log in to book tickets."); return; }
    if (!Number.isInteger(tickets) || tickets < 1 || tickets > event.seatsAvailable) {
      toast.error(`Enter a whole number between 1 and ${event.seatsAvailable}.`); return;
    }
    try {
      const { data } = await api.post(`/events/${event._id}/book`, { tickets });
      toast.success(`Booking confirmed! Booking total: ₹${Number(data.booking.totalPrice).toLocaleString("en-IN")}`);
      await load();
    } catch (error: unknown) {
      if (axios.isAxiosError<{ message?: string }>(error) && !error.response) {
        toast.error("Cannot connect to the booking API. Make sure the backend is running on port 5001.");
      } else if (axios.isAxiosError<{ message?: string }>(error)) {
        toast.error(error.response?.data.message || "Booking failed");
      } else {
        toast.error("Booking failed");
      }
    }
  }

  return <main className="mx-auto max-w-7xl px-5 py-10">
    <section className="mb-10 overflow-hidden rounded-3xl bg-slate-900 px-8 py-12 text-white md:px-12"><p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-indigo-300">Make memories</p><h1 className="max-w-2xl text-4xl font-black leading-tight md:text-5xl">Find your next <span className="text-indigo-300">unforgettable</span> experience.</h1><p className="mt-4 max-w-xl text-slate-300">Discover concerts, conferences, sports and more. Your next great story starts here.</p></section>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-black">Upcoming shows & events</h2><p className="mt-1 text-sm text-slate-500">Choose an event, select your ticket count and confirm your booking.</p></div><span className="text-sm text-slate-500">{events.length} events found</span></div>
    <form onSubmit={(e: FormEvent) => { e.preventDefault(); void load(); }} className="mb-8 grid gap-3 rounded-2xl border bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
      <input placeholder="Search event name" value={filters.name} onChange={e => update("name", e.target.value)} className="field"/><input placeholder="Venue" value={filters.venue} onChange={e => update("venue", e.target.value)} className="field"/>
      <select value={filters.category} onChange={e => update("category", e.target.value)} className="field"><option value="">All categories</option>{["concert", "conference", "sports", "theatre", "workshop", "other"].map(x => <option key={x}>{x}</option>)}</select>
      <input type="date" value={filters.from} onChange={e => update("from", e.target.value)} className="field"/><input type="date" value={filters.to} onChange={e => update("to", e.target.value)} className="field"/>
      <input type="number" min="0" placeholder="Min price" value={filters.minPrice} onChange={e => update("minPrice", e.target.value)} className="field"/><input type="number" min="0" placeholder="Max price" value={filters.maxPrice} onChange={e => update("maxPrice", e.target.value)} className="field"/>
      <button className="rounded-xl bg-brand px-5 py-3 font-bold text-white">Apply filters</button>
    </form>
    {loading ? <p className="py-16 text-center text-slate-500">Loading events...</p> : events.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{events.map(event => <EventCard key={event._id} event={event} onBook={book}/>)}</div> : <div className="rounded-2xl border border-dashed bg-white py-16 text-center text-slate-500">No upcoming events match your search.</div>}
  </main>;
}
