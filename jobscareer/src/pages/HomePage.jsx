import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Sparkles, Flame, Star, ArrowRight, Code2, BarChart3, Palette, Megaphone, Package, Wallet, TrendingUp, Headphones } from "lucide-react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import AdSlot from "../components/AdSlot";
import { JobCardSkeleton } from "../components/Skeleton";
import useSEO from "../hooks/useSEO";

const ICONS = { Code2, BarChart3, Palette, Megaphone, Package, Wallet, TrendingUp, Headphones };

export default function HomePage() {
  useSEO({ title: "Fresh Jobs for Fresh Talent", description: "Browse the latest internships and entry-level jobs from top companies." });
  const [featured, setFeatured] = useState(null);
  const [trending, setTrending] = useState(null);
  const [latest, setLatest] = useState(null);
  const [categories, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/jobs?featured=true&limit=4").then(({ data }) => setFeatured(data.items));
    api.get("/jobs?trending=true&limit=4").then(({ data }) => setTrending(data.items));
    api.get("/jobs?limit=6").then(({ data }) => setLatest(data.items));
    api.get("/categories").then(({ data }) => setCategories(data));
    api.get("/companies").then(({ data }) => setCompanies(data));
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(q)}`);
  };

  return (
    <div>
      {/* HERO */}
      <section className="border-b-2 border-[#121212] bg-[#F3F0E6]" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="tag bg-[#FFD836]"><Sparkles size={11} /> 4,200+ fresher jobs this week</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 leading-[0.95]">
              Land your <span className="bg-[#FFD836] px-2 border-2 border-[#121212] inline-block">first job</span><br />
              without the bull.
            </h1>
            <p className="mt-5 text-lg text-[#4A4A4A] max-w-xl">
              Curated entry-level roles, internships, and graduate programs from companies actually hiring freshers in India.
            </p>
            <form onSubmit={onSearch} className="mt-8 flex items-center bg-white border-2 border-[#121212] shadow-[6px_6px_0_0_#121212] p-2 max-w-xl" data-testid="hero-search-form">
              <Search size={18} className="ml-2" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Job title, skill, or company"
                className="flex-1 px-3 py-3 outline-none"
                data-testid="hero-search-input"
              />
              <button type="submit" className="btn-primary text-sm" data-testid="hero-search-btn">Search</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#4A4A4A]">
              <span className="font-bold">Popular:</span>
              {["Frontend", "Data Analyst", "Designer", "Marketing"].map((p) => (
                <button key={p} onClick={() => navigate(`/jobs?q=${p}`)} className="hover:underline" data-testid={`popular-${p}`}>{p}</button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-[#FFD836] border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5">
              <div className="font-display text-4xl">4.2k+</div>
              <div className="text-sm font-bold mt-1">Live jobs</div>
            </div>
            <div className="bg-[#A3E6D0] border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5 translate-y-6">
              <div className="font-display text-4xl">800+</div>
              <div className="text-sm font-bold mt-1">Companies</div>
            </div>
            <div className="bg-[#D4C4FB] border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5">
              <div className="font-display text-4xl">12k</div>
              <div className="text-sm font-bold mt-1">Hires this year</div>
            </div>
            <div className="bg-white border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5 translate-y-6">
              <div className="font-display text-4xl">95%</div>
              <div className="text-sm font-bold mt-1">Reply rate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<AdSlot 
  position="sidebar" 
  adFormat="square"
  className="w-full max-w-[336px] mx-auto"
/>      </section>

      {/* Featured */}
      <Section title="Featured jobs" icon={<Star size={20} fill="#121212" />} link="/jobs?featured=true">
        <Grid items={featured} renderSkeleton={() => <JobCardSkeleton />} render={(j) => <JobCard key={j.id} job={j} />} />
      </Section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12" data-testid="categories-section">
        <SectionHeader title="Browse by category" link="/categories" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
          {categories.map((c, i) => {
            const Icon = ICONS[c.icon] || Code2;
            const bg = ["#FFD836", "#A3E6D0", "#D4C4FB", "#FFFFFF"][i % 4];
            return (
              <Link
                key={c.id}
                to={`/jobs?category=${encodeURIComponent(c.name)}`}
                className="brutal brutal-hover p-5 flex flex-col gap-2"
                style={{ background: bg }}
                data-testid={`category-${c.name}`}
              >
                <Icon size={22} strokeWidth={2.5} />
                <div className="font-display text-lg leading-tight">{c.name}</div>
                <div className="text-xs font-bold text-[#4A4A4A]">{c.job_count} open roles →</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trending */}
      <Section title="Trending now" icon={<Flame size={20} />} link="/jobs?trending=true">
        <Grid items={trending} renderSkeleton={() => <JobCardSkeleton />} render={(j) => <JobCard key={j.id} job={j} />} />
      </Section>

      {/* Inline ad */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
<AdSlot 
  position="header" 
  adFormat="auto"
  className="w-full"
/>      </section>

      {/* Latest */}
      <Section title="Latest postings" icon={<ArrowRight size={20} />} link="/jobs">
        <Grid items={latest} renderSkeleton={() => <JobCardSkeleton />} render={(j) => <JobCard key={j.id} job={j} />} />
      </Section>

      {/* Companies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12" data-testid="companies-section">
        <SectionHeader title="Companies hiring now" link="/companies" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mt-6">
          {companies.slice(0, 6).map((c) => (
            <Link key={c.id} to={`/companies/${c.id}`} className="brutal brutal-hover bg-white p-4 text-center" data-testid={`company-${c.name}`}>
              {c.logo ? <img src={c.logo} alt={c.name} className="w-12 h-12 mx-auto border-2 border-[#121212]" /> : <div className="w-12 h-12 mx-auto bg-[#D4C4FB] border-2 border-[#121212]" />}
              <div className="font-bold text-sm mt-2 truncate">{c.name}</div>
              <div className="text-xs text-[#4A4A4A]">{c.job_count} jobs</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ title, link }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl">{title}</h2>
      {link && <Link to={link} className="font-bold text-sm hover:underline">View all →</Link>}
    </div>
  );
}

function Section({ title, icon, link, children }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl flex items-center gap-3">
          <span className="bg-[#FFD836] border-2 border-[#121212] p-1.5 inline-flex">{icon}</span>
          {title}
        </h2>
        {link && <Link to={link} className="font-bold text-sm hover:underline">View all →</Link>}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Grid({ items, render, renderSkeleton }) {
  if (items === null) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => <div key={i}>{renderSkeleton()}</div>)}
      </div>
    );
  }
  if (!items?.length) return <p className="text-[#4A4A4A]">No items yet.</p>;
  return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{items.map(render)}</div>;
}