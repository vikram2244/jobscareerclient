import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import { JobCardSkeleton } from "../components/Skeleton";
import AdSlot from "../components/AdSlot";
import useSEO from "../hooks/useSEO";

export default function JobsPage() {
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(params.get("q") || "");

  const filters = useMemo(() => ({
    q: params.get("q") || "",
    category: params.get("category") || "",
    location: params.get("location") || "",
    featured: params.get("featured") === "true" ? true : null,
    trending: params.get("trending") === "true" ? true : null,
    page: parseInt(params.get("page") || "1", 10),
  }), [params]);

  useSEO({ 
    title: filters.category ? `${filters.category} Jobs` : filters.featured ? "Featured Jobs" : filters.trending ? "Trending Jobs" : "All Jobs", 
    description: "Browse all open jobs." 
  });

  useEffect(() => {
    // Fetch categories
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories");
        setCategories(response.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setData(null);
      try {
        const search = new URLSearchParams();
        Object.entries({ ...filters, limit: 12 }).forEach(([k, v]) => {
          if (v !== null && v !== "" && v !== undefined) search.append(k, v);
        });
        const response = await api.get(`/jobs?${search.toString()}`);
        setData(response.data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setData({ items: [], total: 0, pages: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [filters]);

  const updateParam = (key, val) => {
    const next = new URLSearchParams(params);
    if (val === "" || val === null) next.delete(key);
    else next.set(key, val);
    next.set("page", "1");
    setParams(next);
  };

  const goPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSearch = (e) => {
    e.preventDefault();
    updateParam("q", q);
  };

  // Show loading state
  if (loading && !data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-12 gap-8 mt-8">
          <aside className="lg:col-span-3">
            <div className="brutal bg-white p-5">
              <div className="skeleton h-8 w-32 mb-4" />
              <div className="skeleton h-10 w-full mb-4" />
              <div className="skeleton h-64 w-full" />
            </div>
          </aside>
          <main className="lg:col-span-9">
            <div className="grid sm:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-testid="jobs-page">
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">
        {filters.category ? filters.category : filters.featured ? "Featured jobs" : filters.trending ? "Trending jobs" : "All jobs"}
      </h1>
      <p className="text-[#4A4A4A] mt-2">{data?.total ?? 0} openings · curated for freshers</p>

      <div className="grid lg:grid-cols-12 gap-8 mt-8">
        <aside className="lg:col-span-3 space-y-4">
          <div className="brutal bg-white p-5">
            <h4 className="font-display text-lg flex items-center gap-2">
              <SlidersHorizontal size={16} /> Filters
            </h4>
            <form onSubmit={onSearch} className="mt-4">
              <div className="brutal flex items-center bg-white p-1">
                <Search size={14} className="ml-2" />
                <input 
                  value={q} 
                  onChange={(e) => setQ(e.target.value)} 
                  placeholder="Search..." 
                  className="flex-1 px-2 py-2 outline-none text-sm" 
                  data-testid="filter-search-input" 
                />
              </div>
            </form>
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-widest mb-2">Category</p>
              <div className="space-y-1 max-h-64 overflow-y-auto">
                <button 
                  onClick={() => updateParam("category", "")} 
                  className={`block w-full text-left px-2 py-1.5 text-sm font-bold ${!filters.category ? "bg-[#FFD836] border-2 border-[#121212]" : "hover:bg-[#F3F0E6]"}`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button 
                    key={c.id} 
                    onClick={() => updateParam("category", c.name)} 
                    className={`block w-full text-left px-2 py-1.5 text-sm font-bold ${filters.category === c.name ? "bg-[#FFD836] border-2 border-[#121212]" : "hover:bg-[#F3F0E6]"}`} 
                    data-testid={`filter-cat-${c.name}`}
                  >
                    {c.name} <span className="text-[#4A4A4A] font-normal">({c.job_count})</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-widest mb-2">Location</p>
              <input 
                className="brutal-input text-sm" 
                placeholder="Any city or Remote" 
                value={filters.location} 
                onChange={(e) => updateParam("location", e.target.value)} 
                data-testid="filter-location" 
              />
            </div>
          </div>
          <AdSlot position="sidebar" className="min-h-[300px]" />
        </aside>

        <main className="lg:col-span-9">
          {!data || data.items?.length === 0 ? (
            <div className="brutal bg-white p-12 text-center">
              <h3 className="font-display text-xl">No jobs found</h3>
              <p className="text-[#4A4A4A] mt-2">Try clearing some filters.</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4" data-testid="jobs-grid">
                {data.items?.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
              {data.pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8" data-testid="pagination">
                  <button 
                    onClick={() => goPage(filters.page - 1)} 
                    disabled={filters.page <= 1} 
                    className="btn-secondary text-sm disabled:opacity-40"
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  {Array.from({ length: Math.min(data.pages, 8) }).map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => goPage(i + 1)} 
                      className={`px-3 py-2 border-2 border-[#121212] font-bold ${filters.page === i + 1 ? "bg-[#FFD836]" : "bg-white"}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button 
                    onClick={() => goPage(filters.page + 1)} 
                    disabled={filters.page >= data.pages} 
                    className="btn-secondary text-sm disabled:opacity-40"
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}