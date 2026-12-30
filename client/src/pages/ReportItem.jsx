import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ReportItem() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title:"", description:"", category:"Electronics", type:"lost", locationName:"", incidentDate:new Date().toISOString().slice(0,10) });
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function change(e) { setForm({...form,[e.target.name]:e.target.value}); }

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      let imageUrls = [];
      if (image) {
        const body = new FormData(); body.append("image", image);
        const uploaded = await api.post("/uploads/image", body, { headers: { "Content-Type": "multipart/form-data" } });
        imageUrls = [uploaded.data.image.url];
      }
      const { data } = await api.post("/items", {...form,imageUrls});
      navigate(`/items/${data.item._id}`);
    } catch (err) { setError(err.response?.data?.message || "Could not submit the report."); }
    finally { setBusy(false); }
  }

  return <main className="mx-auto max-w-3xl px-5 py-12"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Create a report</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Report an item</h1><p className="mt-2 text-slate-600">Avoid posting private contact details or sensitive identifying information.</p>
    <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-slate-700">Report type<select name="type" value={form.type} onChange={change} className="mt-2 w-full rounded-xl border border-slate-300 p-3"><option value="lost">I lost an item</option><option value="found">I found an item</option></select></label><label className="text-sm font-semibold text-slate-700">Category<select name="category" value={form.category} onChange={change} className="mt-2 w-full rounded-xl border border-slate-300 p-3">{["Electronics","Documents","Bags","Keys","Clothing","Accessories","Other"].map(x=><option key={x}>{x}</option>)}</select></label></div>
      <label className="block text-sm font-semibold text-slate-700">Item title<input required maxLength={120} name="title" value={form.title} onChange={change} className="mt-2 w-full rounded-xl border border-slate-300 p-3"/></label>
      <label className="block text-sm font-semibold text-slate-700">Description<textarea required maxLength={2000} rows={4} name="description" value={form.description} onChange={change} className="mt-2 w-full rounded-xl border border-slate-300 p-3"/></label>
      <label className="block text-sm font-semibold text-slate-700">General location<input required maxLength={160} name="locationName" value={form.locationName} onChange={change} placeholder="Example: College library, Chennai" className="mt-2 w-full rounded-xl border border-slate-300 p-3"/></label>
      <label className="block text-sm font-semibold text-slate-700">Date<input required type="date" name="incidentDate" value={form.incidentDate} onChange={change} className="mt-2 w-full rounded-xl border border-slate-300 p-3"/></label>
      <label className="block text-sm font-semibold text-slate-700">Item photo (optional, JPG/PNG/WebP, max 5MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setImage(e.target.files?.[0]||null)} className="mt-2 block w-full text-sm"/></label>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60">{busy?"Submitting…":"Publish report"}</button>
    </form>
  </main>;
}
