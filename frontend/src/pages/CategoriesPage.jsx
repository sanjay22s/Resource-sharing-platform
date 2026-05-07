import { ArrowRight, Code2, Cpu, FlaskConical, Lightbulb, MonitorCog, Search, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import { categoryCards } from "../data/mockData.js";
import api from "../services/api.js";

const icons = [Code2, MonitorCog, Cpu, FlaskConical, Lightbulb, Zap];

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState(categoryCards);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Subjects");

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/categories");
        if (response.data.departments?.length) {
          setCards(response.data.departments.map((item, index) => ({
            name: item.name,
            count: response.data.subjects?.filter((subject) => subject.department === item.name).length || 0,
            tone: categoryCards[index % categoryCards.length].tone,
          })));
        }
      } catch (err) {
        setCards(categoryCards);
      }
    };
    load();
  }, []);

  const filtered = cards.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      activeCategory === "All Subjects" || item.name === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const openDepartmentResources = (department) => {
    navigate(`/resources?department=${encodeURIComponent(department)}`);
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="glass-card rounded-[28px] p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-black text-slate-950 dark:text-white">Categories</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Browse resources by academic subject and department.</p>
          </div>
          <div className="input-shell flex max-w-sm items-center gap-3">
            <Search size={18} className="text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search subjects..." className="w-full bg-transparent outline-none" />
          </div>
        </div>
      </section>
      <section className="mt-8">
        <div>
          <h2 className="mb-5 text-2xl font-black text-slate-950 dark:text-white">All Subjects</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => openDepartmentResources(item.name)}
                  className="glass-card rounded-2xl p-6 text-left transition hover:-translate-y-1 hover:border-brand-500/30"
                >
                  <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.tone}`}>
                    <Icon size={30} />
                  </span>
                  <h3 className="mt-6 min-h-[56px] text-xl font-black text-slate-950 dark:text-white">{item.name}</h3>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-brand-600 dark:bg-blue-500/10 dark:text-blue-200">{item.count} Resources</span>
                    <ArrowRight size={18} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default CategoriesPage;
