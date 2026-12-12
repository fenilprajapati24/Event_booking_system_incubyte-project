import { Link, NavLink, useNavigate } from "react-router-dom";
import { CalendarDays, LogOut, Ticket } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
      <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="rounded-xl bg-brand p-2 text-white"><CalendarDays size={19}/></span>evently<span className="text-brand">.</span></Link>
      <nav className="flex items-center gap-4 text-sm font-semibold text-slate-600">
        <NavLink to="/" className={({isActive}) => isActive ? "text-brand" : "hover:text-brand"}>Explore</NavLink>
        {user && <NavLink to="/bookings" className={({isActive}) => isActive ? "text-brand" : "hover:text-brand"}>My bookings</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin" className={({isActive}) => isActive ? "text-brand" : "hover:text-brand"}>Admin</NavLink>}
        {user ? <><span className="hidden text-slate-400 sm:inline">Hi, {user.name}</span><button onClick={() => {logout(); navigate("/");}} className="flex items-center gap-1 rounded-lg border px-3 py-2 hover:bg-slate-50"><LogOut size={15}/> Logout</button></> :
          <><Link to="/login" className="hover:text-brand">Log in</Link><Link to="/register" className="rounded-lg bg-brand px-4 py-2 text-white hover:bg-indigo-600">Sign up</Link></>}
      </nav>
    </div>
  </header>;
}
