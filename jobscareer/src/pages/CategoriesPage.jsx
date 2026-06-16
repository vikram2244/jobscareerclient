import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { Code2, BarChart3, Palette, Megaphone, Package, Wallet, TrendingUp, Headphones } from "lucide-react";
import useSEO from "../hooks/useSEO";

const ICONS = { Code2, BarChart3, Palette, Megaphone, Package, Wallet, TrendingUp, Headphones };

export default function CategoriesPage() {
  useSEO({ title: "Job categories" });
  const [categories, setCategories] = useState([]);
  useEffect(() => { api.get("/categories").then(({ data }) => setCategories(data)); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-testid="categories-page">
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">All categories</h1>
      <p className="text-[#4A4A4A] mt-2">Find a role that matches your skills.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8">
        {categories.map((c, i) => {
          const Icon = ICONS[c.icon] || Code2;
          const bg = ["#FFD836", "#A3E6D0", "#D4C4FB", "#FFFFFF"][i % 4];
          return (
            <Link key={c.id} to={`/jobs?category=${encodeURIComponent(c.name)}`} className="brutal brutal-hover p-5 flex flex-col gap-2" style={{ background: bg }} data-testid={`cat-card-${c.name}`}>
              <Icon size={26} strokeWidth={2.5} />
              <div className="font-display text-lg">{c.name}</div>
              <div className="text-xs font-bold text-[#4A4A4A]">{c.job_count} jobs →</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}