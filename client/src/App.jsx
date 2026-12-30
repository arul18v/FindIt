import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { Search, ShieldCheck, MapPin, ArrowRight, PlusCircle, LogOut, UserRound } from "lucide-react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./components/ProtectedRoute";

const highlights = [
  { icon: Search, title: "Search reports", text: "Browse lost and found reports in one place." },
  { icon: ShieldCheck, title: "Claim securely", text: "Use a review process to help verify ownership." },
  { icon: MapPin, title: "Explore nearby", text: "Narrow down reports by their general location." }
];

function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  return <header className="border-b border-slate-200 bg-white">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
      <Link to="/" className="text-2xl font-extrabold tracking-tight text-blue-700">FindIt<span className="text-slate-900">.</span></Link>
      <div className="flex items-center gap-3">
        <Link to="/browse" className="hidden text-sm font-semibold text-slate-600 hover:text-blue-700 sm:block">Browse items</Link>
        {user ? <>
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"><UserRound size={16}/>{user.name}</Link>
          <button onClick={() => { signOut(); navigate("/"); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"><LogOut size={16}/>Log out</button>
        </> : <>
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-blue-700">Log in</Link>
          <Link to="/register" className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Sign up</Link>
        </>}
      </div>
    </nav>
  </header>;
}

function Home() {
  return <div className="min-h-screen bg-slate-50">
    <Header />
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.15fr_.85fr] md:py-28">
        <div>
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">A smarter way to reconnect</span>
          <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">Lost something? <span className="text-blue-600">Let’s find it.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">FindIt brings lost and found reports together, making it easier to discover belongings and return them to the right people.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/browse" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Explore reports <ArrowRight size={18}/></Link>
            <Link to="/report" className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700">Post a report</Link>
          </div>
        </div>
        <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-xl shadow-blue-100/50">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-7 text-white">
            <p className="text-sm font-semibold text-blue-100">FindIt community</p><p className="mt-3 text-3xl font-bold">Every item deserves a way home.</p><p className="mt-4 text-sm leading-6 text-blue-100">Report clearly. Search thoughtfully. Verify before you claim.</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-4"><p className="text-2xl font-bold text-slate-900">01</p><p className="mt-1 text-sm text-slate-500">Report an item</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-2xl font-bold text-slate-900">02</p><p className="mt-1 text-sm text-slate-500">Connect safely</p></div></div>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white"><div className="mx-auto max-w-6xl px-5 py-16"><div className="max-w-xl"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">How it helps</p><h2 className="mt-3 text-3xl font-bold text-slate-900">A simple path from lost to found.</h2></div><div className="mt-9 grid gap-5 md:grid-cols-3">{highlights.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 p-6"><div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-700"><Icon size={22}/></div><h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></article>)}</div></div></section>
    </main>
    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 text-sm text-slate-500"><span>© {new Date().getFullYear()} FindIt</span><span>Built to help belongings find their way home.</span></footer>
  </div>;
}

function Dashboard() {
  const { user } = useAuth();
  return <><Header/><main className="mx-auto max-w-5xl px-5 py-16"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Your account</p><h1 className="mt-3 text-3xl font-bold text-slate-900">Welcome, {user.name}.</h1><p className="mt-3 text-slate-600">Your FindIt account is active. Lost and found reporting tools are coming in the next phase.</p><div className="mt-8 rounded-2xl border border-blue-100 bg-white p-6"><p className="font-semibold text-slate-900">Account details</p><p className="mt-3 text-sm text-slate-600">Email: {user.email}</p><p className="mt-1 text-sm text-slate-600">Role: {user.role}</p></div></main></>;
}

function Placeholder({ title }) {
  return <><Header/><main className="mx-auto max-w-4xl px-5 py-20"><Link to="/" className="text-sm font-semibold text-blue-700">← Back home</Link><h1 className="mt-6 text-3xl font-bold text-slate-900">{title}</h1><p className="mt-3 text-slate-600">This page is part of the next development phase.</p></main></>;
}

export default function App() {
  return <AuthProvider><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/register" element={<AuthPage mode="register"/>}/>
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    <Route path="/browse" element={<Placeholder title="Browse lost and found items"/>}/>
    <Route path="/report" element={<Placeholder title="Report a lost or found item"/>}/>
    <Route path="*" element={<Placeholder title="Page not found"/>}/>
  </Routes></AuthProvider>;
}
