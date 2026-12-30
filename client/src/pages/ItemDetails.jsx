import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ItemDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [item,setItem]=useState(null);
  const [matches,setMatches]=useState([]);
  const [message,setMessage]=useState("");
  const [proof,setProof]=useState("");
  const [notice,setNotice]=useState("");
  const [error,setError]=useState("");
  useEffect(()=>{api.get(`/items/${id}`).then(r=>setItem(r.data.item)).catch(()=>setError("Could not load this report."));api.get(`/matches/${id}`).then(r=>setMatches(r.data.matches)).catch(()=>{});},[id]);
  async function claim(e){e.preventDefault();setNotice("");setError("");try{await api.post(`/claims/${id}`,{message,proofDescription:proof});setNotice("Claim submitted. The report owner can now review it.");setMessage("");setProof("");}catch(err){setError(err.response?.data?.message||"Unable to submit claim.");}}
  if(error&&!item)return <main className="mx-auto max-w-4xl px-5 py-16 text-red-700">{error}</main>;
  if(!item)return <main className="mx-auto max-w-4xl px-5 py-16 text-slate-500">Loading report…</main>;
  const owner=user?.id===item.reporter?._id || user?.id===item.reporter;
  return <main className="mx-auto max-w-5xl px-5 py-12"><Link to="/browse" className="text-sm font-semibold text-blue-700">← Browse reports</Link><div className="mt-6 grid gap-8 md:grid-cols-[1fr_1fr]"><div>{item.imageUrls?.[0]?<img src={item.imageUrls[0]} alt={item.title} className="w-full rounded-2xl object-cover"/>:<div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-blue-50 text-5xl font-bold text-blue-200">FindIt</div>}</div><section><span className="text-xs font-bold uppercase tracking-widest text-blue-600">{item.type} · {item.category}</span><h1 className="mt-3 text-3xl font-bold text-slate-900">{item.title}</h1><p className="mt-4 whitespace-pre-wrap leading-7 text-slate-600">{item.description}</p><div className="mt-5 space-y-2 text-sm text-slate-500"><p>Location: {item.locationName}</p><p>Date: {new Date(item.incidentDate).toLocaleDateString()}</p><p>Reported by: {item.reporter?.name||"FindIt user"}</p><p>Status: {item.status}</p></div>
  {user&&!owner&&item.status==="active"&&<form onSubmit={claim} className="mt-7 space-y-3 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-slate-900">Submit an ownership claim</h2><label className="block text-sm font-semibold">Message<textarea required value={message} onChange={e=>setMessage(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-slate-300 p-3"/></label><label className="block text-sm font-semibold">Private proof details<textarea required value={proof} onChange={e=>setProof(e.target.value)} rows={3} placeholder="Describe a detail that helps verify ownership. This is not public." className="mt-1 w-full rounded-xl border border-slate-300 p-3"/></label><button className="w-full rounded-xl bg-blue-600 p-3 font-semibold text-white">Submit claim</button></form>}
  {notice&&<p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}</section></div>
  {matches.length>0&&<section className="mt-14"><h2 className="text-2xl font-bold text-slate-900">Potential matches</h2><p className="mt-1 text-sm text-slate-500">Suggestions are automated and must be checked by people.</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{matches.map(m=><Link key={m.item._id} to={`/items/${m.item._id}`} className="rounded-xl border border-slate-200 bg-white p-4"><p className="font-bold">{m.item.title}</p><p className="mt-1 text-sm text-slate-500">{m.item.locationName}</p><p className="mt-2 text-xs font-bold text-blue-700">Match score: {m.score}%</p></Link>)}</div></section>}
  </main>;
}
