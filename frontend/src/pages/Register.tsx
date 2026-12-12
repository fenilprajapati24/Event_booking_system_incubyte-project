import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
export default function Register(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [busy,setBusy]=useState(false);const {register}=useAuth();const navigate=useNavigate();
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);try{await register(name,email,password);toast.success("Account created!");navigate("/");}catch(err:any){toast.error(err.response?.data?.message||"Registration failed");}finally{setBusy(false);}}
 return <div className="mx-auto max-w-md px-5 py-16"><div className="rounded-3xl border bg-white p-8 shadow-sm"><h1 className="text-3xl font-black">Create account</h1><p className="mb-8 mt-2 text-sm text-slate-500">Join Evently and find your next experience.</p><form onSubmit={submit} className="space-y-4">
 {[[ "Full name",name,setName,"text"],["Email",email,setEmail,"email"],["Password",password,setPassword,"password"]].map(([label,value,set,type]:any)=><label key={label} className="block text-sm font-semibold">{label}<input required minLength={type==="password"?8:undefined} type={type} value={value} onChange={e=>set(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand"/></label>)}
 <button disabled={busy} className="w-full rounded-xl bg-brand py-3 font-bold text-white">{busy?"Creating...":"Create account"}</button></form><p className="mt-6 text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-brand" to="/login">Log in</Link></p></div></div>;
}
