import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, IndianRupee, Briefcase, ExternalLink, Bookmark, ArrowLeft, Copy } from "lucide-react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import AdSlot from "../components/AdSlot";
import { useBookmarks } from "../context/BookmarkContext";
import useSEO from "../hooks/useSEO";
import { toast } from "sonner";

// Custom Twitter icon
const TwitterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

// Custom LinkedIn icon
const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function JobDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const { toggleBookmark, isBookmarked, addRecent, recent } = useBookmarks();

  useEffect(() => {
    setData(null);
    api.get(`/jobs/${id}`).then(({ data }) => {
      setData(data);
      addRecent(data.job);
    }).catch(() => setData({ error: true }));
    window.scrollTo(0, 0);
  }, [id]);

  useSEO({
    title: data?.job ? `${data.job.title} at ${data.job.company}` : "Job",
    description: data?.job?.description?.slice(0, 160),
    image: data?.job?.logo,
  });

  if (!data) return <div className="max-w-7xl mx-auto px-4 py-12 font-bold">Loading job...</div>;
  if (data.error) return <div className="max-w-7xl mx-auto px-4 py-12 font-bold">Job not found.</div>;
  const job = data.job;
  const saved = isBookmarked(job.id);

  const share = (platform) => {
    const url = window.location.href;
    const text = `${job.title} at ${job.company}`;
    if (platform === "copy") {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
      return;
    }
    const links = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };
    window.open(links[platform], "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-testid="job-details-page">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm font-bold mb-4 hover:underline">
        <ArrowLeft size={14} /> Back to jobs
      </Link>

      <div className="grid lg:grid-cols-12 gap-8">
        <main className="lg:col-span-8 space-y-6">
          <div className="brutal-lg bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              {job.logo ? (
                <img src={job.logo} alt={job.company} className="w-16 h-16 border-2 border-[#121212] object-cover bg-white" />
              ) : (
                <div className="w-16 h-16 border-2 border-[#121212] bg-[#A3E6D0] font-display flex items-center justify-center text-2xl">{job.company?.[0] || "C"}</div>
              )}
              <div className="flex-1 min-w-0">
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight" data-testid="job-title">{job.title}</h1>
                <p className="text-[#4A4A4A] font-bold mt-1">{job.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              <span className="tag"><MapPin size={11} /> {job.location}</span>
              <span className="tag"><Briefcase size={11} /> {job.experience}</span>
              <span className="tag bg-[#A3E6D0]"><IndianRupee size={11} /> {job.salary}</span>
              <span className="tag">{job.category}</span>
              <span className="tag bg-[#D4C4FB]">{job.job_type}</span>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <a href={job.apply_link} target="_blank" rel="noreferrer" className="btn-primary" data-testid="apply-job-btn">
                Apply now <ExternalLink size={16} />
              </a>
              <button onClick={() => toggleBookmark(job)} className="btn-secondary" data-testid="save-job-btn">
                <Bookmark size={16} fill={saved ? "#121212" : "none"} /> {saved ? "Saved" : "Save"}
              </button>
              <div className="flex items-center border-2 border-[#121212] bg-white">
                <button onClick={() => share("twitter")} className="p-2 hover:bg-[#FFD836] border-r-2 border-[#121212]" aria-label="Share Twitter">
                  <TwitterIcon size={16} />
                </button>
                <button onClick={() => share("linkedin")} className="p-2 hover:bg-[#FFD836] border-r-2 border-[#121212]" aria-label="Share LinkedIn">
                  <LinkedinIcon size={16} />
                </button>
                <button onClick={() => share("copy")} className="p-2 hover:bg-[#FFD836]" aria-label="Share Copy">
                  <Copy size={16} />
                </button>
              </div>
            </div>
          </div>

          <Block title="Job Description">
            <p className="leading-relaxed text-[#4A4A4A] whitespace-pre-line">{job.description}</p>
          </Block>

          <Block title="Eligibility">
            <p className="leading-relaxed text-[#4A4A4A]">{job.eligibility}</p>
          </Block>

          <Block title="Required Skills">
            <div className="flex flex-wrap gap-2">
              {job.skills?.map((s) => <span key={s} className="tag bg-[#FFD836]">{s}</span>)}
            </div>
          </Block>

          <Block title="Responsibilities">
            <ul className="space-y-2">
              {job.responsibilities?.map((r, i) => (
                <li key={i} className="flex gap-3 text-[#4A4A4A]">
                  <span className="bg-[#A3E6D0] border-2 border-[#121212] w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Block>

          <AdSlot position="inline" className="min-h-[140px]" />

          {data.related?.length > 0 && (
            <div>
              <h3 className="font-display text-2xl mb-4">Related jobs</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {data.related.map((j) => <JobCard key={j.id} job={j} variant="compact" />)}
              </div>
            </div>
          )}
        </main>

        <aside className="lg:col-span-4 space-y-4">
          <AdSlot position="sidebar" className="min-h-[280px]" />
          <div className="brutal bg-white p-5">
            <h4 className="font-display text-lg">About the company</h4>
            <p className="text-sm text-[#4A4A4A] mt-2">{job.company} is hiring across roles. Visit their profile to see all openings.</p>
          </div>

          {recent.length > 1 && (
            <div className="brutal bg-[#F3F0E6] p-5">
              <h4 className="font-display text-lg mb-3">Recently viewed</h4>
              <div className="space-y-2">
                {recent.filter((r) => r.id !== job.id).slice(0, 4).map((r) => (
                  <Link key={r.id} to={`/jobs/${r.id}`} className="flex gap-2 items-center hover:bg-white p-2 border-2 border-transparent hover:border-[#121212]">
                    {r.logo ? <img src={r.logo} className="w-8 h-8 border border-[#121212]" alt="" /> : <div className="w-8 h-8 bg-white border border-[#121212]" />}
                    <div className="text-sm font-bold truncate">{r.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
          <AdSlot position="sidebar" className="min-h-[200px]" />
        </aside>
      </div>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <section className="brutal bg-white p-6">
      <h3 className="font-display text-xl mb-3">{title}</h3>
      {children}
    </section>
  );
}