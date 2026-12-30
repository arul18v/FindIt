import { useEffect,useState } from "react";
import api from "../services/api";

export default function AdminDashboard(){
 const [data,setData]=useState(null);const [error,setError]=useState("");
 useEffect(()=>{api.get("/admin/analytics").then(r=>setData(r.data.analytics)).catch(e=>setError(e.response?.data?.message||"Unable to load admin analytics."));},[]);
 return <main className="mx-auto max-w-5xl px-5 py-12"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Administration</p><h1 className="mt-2 text-3xl font-bold">Platform overview</h1>{error&&<p className="mt-5 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}{data&&<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(data).map(([key,value])=><div key={key} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="text-sm capitalize text-slate-500">{key.replace(/[A-Z]/g,x=>" "+x.toLowerCase())}</p><p className="mt-2 text-3xl font-bold text-slate-900">{value}</p></div>)}</div>}</main>;
}
