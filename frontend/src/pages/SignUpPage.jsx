import { Mail, Lock, UserRound, Building2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { departments } from "../data/mockData.js";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", department: "Computer Science", role: "student" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await signup(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
    }
  };

  return (
    <PageTransition className="mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <section>
        <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-brand-600 dark:bg-blue-500/10 dark:text-blue-200">
          Join CampusHub
        </p>
        <h1 className="mt-6 max-w-xl text-5xl font-black leading-tight text-slate-950 dark:text-white">
          Create your resource sharing account.
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
          Start uploading notes, collecting useful files, and collaborating with your department.
        </p>
      </section>
      <form onSubmit={submit} className="glass-card rounded-[28px] p-8 sm:p-10">
        <h2 className="text-3xl font-black text-slate-950 dark:text-white">Sign Up</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <label>
            <span className="text-sm font-bold">Full Name</span>
            <div className="input-shell mt-2 flex items-center gap-3"><UserRound size={18} className="text-slate-400" /><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-transparent outline-none" placeholder="Your name" /></div>
          </label>
          <label>
            <span className="text-sm font-bold">Email</span>
            <div className="input-shell mt-2 flex items-center gap-3"><Mail size={18} className="text-slate-400" /><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-transparent outline-none" placeholder="you@college.edu" /></div>
          </label>
          <label>
            <span className="text-sm font-bold">Password</span>
            <div className="input-shell mt-2 flex items-center gap-3"><Lock size={18} className="text-slate-400" /><input required minLength={6} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full bg-transparent outline-none" placeholder="6+ characters" /></div>
          </label>
          <label>
            <span className="text-sm font-bold">Department</span>
            <div className="input-shell mt-2 flex items-center gap-3"><Building2 size={18} className="text-slate-400" /><select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full bg-transparent outline-none">{departments.map((item) => <option key={item}>{item}</option>)}</select></div>
          </label>
        </div>
        {error && <p className="mt-5 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 dark:bg-rose-500/10">{error}</p>}
        <button className="primary-btn mt-7 w-full" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button>
        <p className="mt-8 text-center text-slate-600 dark:text-slate-400">
          Already have an account? <Link className="font-bold text-brand-600" to="/login">Login</Link>
        </p>
      </form>
    </PageTransition>
  );
};

export default SignUpPage;
