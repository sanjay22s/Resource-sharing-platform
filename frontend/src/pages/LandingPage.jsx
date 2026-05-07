import { motion } from "framer-motion";
import { BookOpen, Search, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";
import ResourceCard from "../components/ResourceCard.jsx";
import PageTransition from "../components/PageTransition.jsx";
import { departments, resourceTypes, sampleResources, subjects } from "../data/mockData.js";

const LandingPage = () => (
  <PageTransition className="soft-grid">
    <section className="mx-auto grid min-h-[560px] max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:items-center">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl dark:text-white"
        >
          Share <span className="text-brand-600">Knowledge.</span>
          <br />
          Build <span className="text-brand-600">Success.</span>
        </motion.h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          CampusHub helps students and faculty upload, discover, review, and download academic resources in one polished workspace.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/upload" className="primary-btn">
            <UploadCloud size={18} />
            Upload Resource
          </Link>
          <Link to="/resources" className="secondary-btn">
            <BookOpen size={18} />
            Browse Resources
          </Link>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="relative min-h-[390px]"
      >
        <div className="absolute left-4 top-24 hidden h-36 w-36 rounded-[34px] bg-emerald-100 shadow-glass lg:block dark:bg-emerald-500/10" />
        <div className="absolute bottom-2 left-0 hidden h-20 w-48 rounded-2xl bg-white shadow-glass lg:block dark:bg-white/10" />
        <div className="glass-card relative ml-auto max-w-xl rounded-[28px] p-5">
          <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-glass dark:border-white/10 dark:bg-slate-900">
            <div className="mb-8 flex items-center gap-2">
              <span className="brand-gradient h-3 w-3 rounded-full" />
              <span className="text-xs font-black text-slate-900 dark:text-white">CampusHub</span>
            </div>
            <h2 className="text-2xl font-black text-slate-950 dark:text-white">Find the resources you need</h2>
            <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950">
              <Search className="mt-1 text-slate-400" size={18} />
              <span className="flex-1 text-sm text-slate-500">Search for notes, books, papers...</span>
              <span className="primary-btn px-4 py-2">
                <Search size={16} />
              </span>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-3">
              {["PDF", "DOCX", "PPT"].map((type, index) => (
                <div key={type} className="rounded-2xl bg-blue-50 p-4 text-center dark:bg-blue-500/10">
                  <p className="text-2xl font-black text-brand-600">{index + 3}k</p>
                  <p className="text-xs font-semibold text-slate-500">{type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>

    <section className="mx-auto -mt-6 max-w-7xl px-4 sm:px-6">
      <div className="glass-card grid gap-4 rounded-2xl p-4 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_auto]">
        <div className="input-shell flex items-center gap-3">
          <Search size={18} className="text-slate-400" />
          <span className="text-slate-500">Search for notes, books, papers...</span>
        </div>
        {[departments, subjects, resourceTypes].map((list, index) => (
          <select key={index} className="input-shell">
            <option>{index === 0 ? "All Departments" : index === 1 ? "All Subjects" : "All Resource Types"}</option>
            {list.map((item) => <option key={item}>{item}</option>)}
          </select>
        ))}
        <Link to="/resources" className="primary-btn">Search</Link>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-950 dark:text-white">Popular Resources</h2>
        <Link to="/resources" className="text-sm font-bold text-brand-600">View all</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {sampleResources.map((item) => <ResourceCard key={item._id} item={item} />)}
      </div>
    </section>

  </PageTransition>
);

export default LandingPage;
