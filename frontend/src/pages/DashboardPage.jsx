import { motion } from "framer-motion";
import { Activity, BarChart3, BookOpen, Download, UploadCloud } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import ResourceCard from "../components/ResourceCard.jsx";
import { sampleResources } from "../data/mockData.js";
import api from "../services/api.js";

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalResources: sampleResources.length,
    totalDownloads: sampleResources.reduce((sum, item) => sum + item.downloads, 0),
    trending: sampleResources.slice(0, 3),
    recentResources: sampleResources.slice(0, 4),
    weeklyDownloads: [
      { label: "2026-04-30", count: 12 },
      { label: "2026-05-01", count: 18 },
      { label: "2026-05-02", count: 9 },
      { label: "2026-05-03", count: 24 },
      { label: "2026-05-04", count: 34 },
      { label: "2026-05-05", count: 26 },
      { label: "2026-05-06", count: 42 },
    ],
    activityFeed: [],
    categoryStats: [],
  });

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/resources/analytics");
        setStats((current) => ({ ...current, ...response.data }));
      } catch (err) {
        // Demo values stay visible until the API has MongoDB data.
      }
    };
    load();
  }, []);

  const maxDownloads = useMemo(
    () => Math.max(...stats.weeklyDownloads.map((item) => item.count), 1),
    [stats.weeklyDownloads],
  );

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="glass-card overflow-hidden rounded-[28px] p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.22em] text-brand-600 dark:text-blue-200">
              <Activity size={16} /> CampusHub Dashboard
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-slate-950 sm:text-5xl dark:text-white">
              Manage uploads, downloads, and campus activity.
            </h1>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              A SaaS-style command center for students, faculty, and admins.
            </p>
          </div>
          <Link to="/upload" className="primary-btn self-start lg:self-center">
            <UploadCloud size={18} /> Upload Resource
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          ["Resources", stats.totalResources, BookOpen, "bg-blue-50 text-brand-600 dark:bg-blue-500/10 dark:text-blue-200"],
          ["Downloads", stats.totalDownloads, Download, "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-200"],
          ["Trending", stats.trending.length, BarChart3, "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-200"],
        ].map(([label, value, Icon, tone], index) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className="glass-card rounded-2xl p-6">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}><Icon size={22} /></span>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">{label}</p>
            <p className="mt-2 text-4xl font-black text-slate-950 dark:text-white">{value}</p>
          </motion.div>
        ))}
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Weekly downloads</h2>
          <div className="mt-6 grid h-72 grid-cols-7 items-end gap-3">
            {stats.weeklyDownloads.map((row) => (
              <div key={row.label} className="flex h-full flex-col justify-end gap-3">
                <div className="flex flex-1 items-end rounded-full bg-slate-100 p-1 dark:bg-white/10">
                  <div className="brand-gradient w-full rounded-full" style={{ height: `${Math.max((row.count / maxDownloads) * 100, 12)}%` }} />
                </div>
                <p className="text-center text-xs font-bold text-slate-500">{new Date(row.label).toLocaleDateString("en-US", { weekday: "short" })}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Activity feed</h2>
          <div className="mt-5 space-y-3">
            {(stats.activityFeed.length ? stats.activityFeed : stats.trending).slice(0, 5).map((item) => (
              <div key={item._id} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{item.resource?.title || item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.user?.name || item.uploadedBy?.name || "CampusHub"} updated recently</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">Recent resources</h2>
          <Link to="/resources" className="text-sm font-bold text-brand-600">Browse library</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {(stats.recentResources.length ? stats.recentResources : sampleResources).slice(0, 4).map((item) => <ResourceCard key={item._id} item={item} />)}
        </div>
      </section>
    </PageTransition>
  );
};

export default DashboardPage;
