import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);
  const {login}=useAuth(); const navigate=useNavigate();
  async function submit(e:FormEvent){e.preventDefault();setBusy(true);try{await login(email,password);toast.success("Welcome back!");navigate("/");}catch(err:any){toast.error(err.response?.data?.message||"Login failed");}finally{setBusy(false);}}
  return <AuthLayout title="Welcome back" subtitle="Log in to discover and book your next experience."><form onSubmit={submit} className="space-y-4"><Field label="Email" type="email" value={email} set={setEmail}/><Field label="Password" type="password" value={password} set={setPassword}/><button disabled={busy} className="w-full rounded-xl bg-brand py-3 font-bold text-white disabled:opacity-60">{busy?"Signing in...":"Log in"}</button></form><p className="mt-6 text-center text-sm text-slate-500">New to Evently? <Link className="font-bold text-brand" to="/register">Create account</Link></p></AuthLayout>;
}
function Field({label,type,value,set}:{label:string;type:string;value:string;set:(v:string)=>void}){return <label className="block text-sm font-semibold">{label}<input required type={type} value={value} onChange={e=>set(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-indigo-100"/></label>}
function AuthLayout({title,subtitle,children}:{title:string;subtitle:string;children:React.ReactNode}){return <div className="mx-auto max-w-md px-5 py-16"><div className="rounded-3xl border bg-white p-8 shadow-sm"><h1 className="text-3xl font-black">{title}</h1><p className="mb-8 mt-2 text-sm text-slate-500">{subtitle}</p>{children}</div></div>}
