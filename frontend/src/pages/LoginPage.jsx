import { BookOpen, Mail, Lock, ShieldCheck, UsersRound } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Brand from "../components/Brand.jsx";
import PageTransition from "../components/PageTransition.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", rememberMe: true });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your details and try again.");
    }
  };

  return (
    <PageTransition className="grid min-h-[calc(100vh-81px)] lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-blue-50 px-10 py-12 lg:block dark:bg-slate-950">
        <Brand />
        <div className="mt-24 max-w-xl">
          <h1 className="text-5xl font-black leading-tight text-slate-950 dark:text-white">
            Welcome Back!
            <br />
            <span className="text-brand-600">Login to Continue</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Access your account to upload, share, and discover academic resources with your peers.
          </p>
        </div>
        <div className="absolute bottom-16 left-10 right-10 grid max-w-4xl gap-5 md:grid-cols-3">
          {[
            ["Access Resources", "Find notes, papers, and materials.", BookOpen],
            ["Collaborate", "Share knowledge and learn together.", UsersRound],
            ["Secure", "Your data stays protected.", ShieldCheck],
          ].map(([title, copy, Icon]) => (
            <div key={title} className="flex items-start gap-4">
              <span className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-black text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-12">
        <form onSubmit={submit} className="glass-card w-full max-w-xl rounded-[28px] p-8 sm:p-10">
          <h2 className="text-4xl font-black text-slate-950 dark:text-white">Login</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Enter your credentials to access your account</p>
          <div className="mt-8 space-y-5">
            <label className="block">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Email Address</span>
              <div className="input-shell mt-2 flex items-center gap-3">
                <Mail size={19} className="text-slate-400" />
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" className="w-full bg-transparent outline-none" />
              </div>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Password</span>
              <div className="input-shell mt-2 flex items-center gap-3">
                <Lock size={19} className="text-slate-400" />
                <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" className="w-full bg-transparent outline-none" />
              </div>
            </label>
            <label className="flex items-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={form.rememberMe} onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })} className="rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              Remember me
            </label>
            {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 dark:bg-rose-500/10">{error}</p>}
            <button className="primary-btn w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
          </div>
          <p className="mt-8 text-center text-slate-600 dark:text-slate-400">
            Don't have an account? <Link className="font-bold text-brand-600" to="/signup">Sign Up</Link>
          </p>
        </form>
      </section>
    </PageTransition>
  );
};

export default LoginPage;
