import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import ResourceCard from "../components/ResourceCard.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import api from "../services/api.js";
import { departments, resourceTypes, sampleResources, subjects } from "../data/mockData.js";

const ResourcesPage = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [resources, setResources] = useState(sampleResources);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(() => ({
    category: searchParams.get("category") || "",
    department: searchParams.get("department") || "",
    subject: searchParams.get("subject") || "",
    sort: "latest",
  }));
  const [loading, setLoading] = useState(false);

  const loadResources = async (nextFilters = filters, nextQuery = query) => {
    setLoading(true);
    try {
      const response = await api.get("/resources", { params: { search: nextQuery, ...nextFilters } });
      setResources(response.data.length ? response.data : sampleResources);
    } catch (err) {
      setResources(sampleResources);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const nextFilters = {
      category: searchParams.get("category") || "",
      department: searchParams.get("department") || "",
      subject: searchParams.get("subject") || "",
      sort: "latest",
    };
    setFilters(nextFilters);
    loadResources(nextFilters, query);
  }, [searchParams]);

  const visible = useMemo(() => {
    const q = query.toLowerCase();
    return resources.filter((item) => {
      const text = `${item.title} ${item.description} ${item.department} ${item.subject} ${item.category}`.toLowerCase();
      return (!q || text.includes(q)) &&
        (!filters.category || item.category === filters.category) &&
        (!filters.department || item.department === filters.department) &&
        (!filters.subject || item.subject === filters.subject);
    });
  }, [resources, query, filters]);

  const handleDownload = async (item) => {
    if (item._id?.startsWith("sample")) return;
    const response = await api.post(`/resources/${item._id}/download`);
    window.open(response.data.fileUrl, "_blank", "noopener,noreferrer");
    loadResources();
  };

  const canDeleteResource = (item) => {
    if (!user || item._id?.startsWith("sample")) return false;
    const uploaderId = item.uploadedBy?._id || item.uploadedBy;
    return user.role === "admin" || uploaderId === user.id;
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(`Delete "${item.title}" permanently?`);
    if (!confirmed) return;
    await api.delete(`/resources/${item._id}`);
    setResources((current) => current.filter((resource) => resource._id !== item._id));
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="glass-card rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.22em] text-brand-600 dark:text-blue-200">
              <SlidersHorizontal size={16} /> Resource Library
            </p>
            <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
              {filters.department ? `${filters.department} Resources` : "Find study material fast"}
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">Search notes, books, previous papers, presentations, and projects across campus departments.</p>
          </div>
          <div className="rounded-2xl bg-blue-50 px-6 py-4 dark:bg-blue-500/10">
            <p className="text-sm font-semibold text-slate-500">Showing</p>
            <p className="text-3xl font-black text-brand-600">{visible.length}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.7fr_auto]">
          <div className="input-shell flex items-center gap-3">
            <Search size={18} className="text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, topic, or author" className="w-full bg-transparent outline-none" />
          </div>
          {[
            ["category", "All Types", resourceTypes],
            ["department", "All Departments", departments],
            ["subject", "All Subjects", subjects],
          ].map(([key, label, options]) => (
            <select key={key} value={filters[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} className="input-shell">
              <option value="">{label}</option>
              {options.map((item) => <option key={item}>{item}</option>)}
            </select>
          ))}
          <button onClick={loadResources} className="primary-btn"><Filter size={17} /> Apply</button>
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="glass-card col-span-full rounded-2xl p-10 text-center font-semibold text-slate-500">Loading resources...</div>
        ) : visible.length ? (
          visible.map((item) => (
            <ResourceCard
              key={item._id}
              item={item}
              onDownload={handleDownload}
              onDelete={handleDelete}
              canDelete={canDeleteResource(item)}
            />
          ))
        ) : (
          <div className="glass-card col-span-full rounded-2xl p-10 text-center">
            <h2 className="text-2xl font-black text-slate-950 dark:text-white">No resources found</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Try another keyword or clear one of the filters.</p>
          </div>
        )}
      </section>
    </PageTransition>
  );
};

export default ResourcesPage;
