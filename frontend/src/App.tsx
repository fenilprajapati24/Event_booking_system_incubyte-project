import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import { Toaster } from "react-hot-toast";
function Layout(){return <><Navbar/><Routes><Route path="/" element={<Events/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute/>}><Route path="/bookings" element={<MyBookings/>}/><Route element={<AdminRoute/>}><Route path="/admin" element={<AdminDashboard/>}/></Route></Route><Route path="*" element={<div className="p-16 text-center">Page not found.</div>}/></Routes><footer className="mt-16 border-t bg-white py-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Evently. Discover experiences worth remembering.</footer><Toaster position="top-right"/></>}
export default function App(){return <AuthProvider><BrowserRouter><Layout/></BrowserRouter></AuthProvider>}
