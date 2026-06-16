import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import JobCard from "../components/JobCard";
import useSEO from "../hooks/useSEO";
import AdSlot from "../components/AdSlot";
import { ExternalLink } from "lucide-react";

export function CompaniesListPage() {
  useSEO({ title: "Companies hiring" });
  const [companies, setCompanies] = useState([]);
  useEffect(() => { api.get("/companies").then(({ data }) => setCompanies(data)); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-testid="companies-page">
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">Companies</h1>
      <p className="text-[#4A4A4A] mt-2">{companies.length} companies hiring freshers</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8">
        {companies.map((c) => (
          <Link key={c.id} to={`/companies/${c.id}`} className="brutal brutal-hover bg-white p-5 text-center" data-testid={`co-card-${c.name}`}>
            {c.logo ? <img src={c.logo} alt={c.name} className="w-16 h-16 mx-auto border-2 border-[#121212]" /> : <div className="w-16 h-16 mx-auto bg-[#FFD836] border-2 border-[#121212]" />}
            <div className="font-display text-base mt-3 truncate">{c.name}</div>
            <div className="text-xs text-[#4A4A4A] mt-1 line-clamp-2">{c.description}</div>
            <div className="text-xs font-bold mt-2">{c.job_count} open roles</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CompanyDetailsPage() {
  const { id } = useParams();
  const [c, setC] = useState(null);
  useEffect(() => { api.get(`/companies/${id}`).then(({ data }) => setC(data)).catch(() => setC({ error: true })); }, [id]);
  useSEO({ title: c?.name, description: c?.description, image: c?.logo });

  if (!c) return <div className="max-w-7xl mx-auto p-12 font-bold">Loading...</div>;
  if (c.error) return <div className="max-w-7xl mx-auto p-12 font-bold">Company not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-testid="company-details">
      <div className="brutal-lg bg-white p-8 flex flex-col sm:flex-row gap-6 items-start">
        {c.logo ? <img src={c.logo} alt={c.name} className="w-24 h-24 border-2 border-[#121212]" /> : <div className="w-24 h-24 bg-[#FFD836] border-2 border-[#121212]" />}
        <div className="flex-1">
          <h1 className="font-display text-3xl sm:text-4xl">{c.name}</h1>
          <p className="text-[#4A4A4A] mt-2 max-w-2xl">{c.description}</p>
          {c.website && (
            <a href={c.website} target="_blank" rel="noreferrer" className="btn-primary mt-4 text-sm inline-flex">
              Visit website <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl mt-10 mb-5">Open positions at {c.name}</h2>
      {c.jobs?.length === 0 ? (
        <p className="text-[#4A4A4A]">No active openings right now.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {c.jobs.map((j) => <JobCard key={j.id} job={j} />)}
        </div>
      )}

      <div className="mt-10">
        <AdSlot position="footer" className="min-h-[120px]" />
      </div>
    </div>
  );
}