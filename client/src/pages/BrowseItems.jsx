import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import api from "../services/api";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      api.get("/items", { params: { q, type } })
        .then(({ data }) => setItems(data.items))
        .catch(() => setError("Could not load reports. Check the API and database connection."))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [q, type]);

  return <main className="mx-auto min-h-screen max-w-6xl px-5 py-12">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Community reports</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Browse items</h1><p className="mt-2 text-slate-600">Search reports and look for a possible match.</p></div><Link to="/report" className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white">Create report</Link></div>
    <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_200px]"><label className="relative"><Search className="absolute left-4 top-3.5 text-slate-400" size={19}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, details or location" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500"/></label><select value={type} onChange={e=>setType(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3"><option value="">Lost and found</option><option value="lost">Lost items</option><option value="found">Found items</option></select></div>
    {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
    {loading ? <p className="py-12 text-center text-slate-500">Loading reports…</p> : items.length === 0 ? <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">No reports found. Try another search.</div> : <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><Link key={item._id} to={`/items/${item._id}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">{item.imageUrls?.[0] ? <img src={item.imageUrls[0]} alt={item.title} className="h-48 w-full object-cover"/> : <div className="flex h-48 items-center justify-center bg-blue-50 text-4xl font-bold text-blue-200">FindIt</div>}<div className="p-5"><span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${item.type==="lost"?"bg-amber-50 text-amber-700":"bg-emerald-50 text-emerald-700"}`}>{item.type}</span><h2 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h2><p className="mt-2 line-clamp-2 text-sm text-slate-600">{item.description}</p><p className="mt-4 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15}/>{item.locationName}</p></div></Link>)}</div>}
  </main>;
}
