import { Link } from "react-router-dom";
import { MapPin, Briefcase, IndianRupee, Bookmark, Star, Flame } from "lucide-react";
import { useBookmarks } from "../context/BookmarkContext";

export default function JobCard({ job, variant = "default" }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const saved = isBookmarked(job.id);

  return (
    <article
      className="bg-white border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5 flex flex-col gap-3 brutal-hover relative"
      data-testid={`job-card-${job.id}`}
    >
      <button
        onClick={(e) => { e.preventDefault(); toggleBookmark(job); }}
        className={`absolute top-3 right-3 p-1.5 border-2 border-[#121212] ${saved ? "bg-[#FFD836]" : "bg-white"}`}
        aria-label="Bookmark"
        data-testid={`bookmark-btn-${job.id}`}
      >
        <Bookmark size={14} fill={saved ? "#121212" : "none"} strokeWidth={2.5} />
      </button>

      <div className="flex items-start gap-3 pr-10">
        {job.logo ? (
          <img src={job.logo} alt={job.company} className="w-12 h-12 border-2 border-[#121212] object-cover bg-white" />
        ) : (
          <div className="w-12 h-12 border-2 border-[#121212] bg-[#D4C4FB] flex items-center justify-center font-display">
            {job.company?.[0] || "C"}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <Link to={`/jobs/${job.id}`} className="font-display text-lg leading-tight hover:underline block truncate" data-testid={`job-title-${job.id}`}>
            {job.title}
          </Link>
          <Link to={`/companies?name=${encodeURIComponent(job.company)}`} className="text-sm text-[#4A4A4A] hover:text-[#121212] block truncate">
            {job.company}
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {job.featured && (
          <span className="tag bg-[#FFD836]">
            <Star size={11} /> Featured
          </span>
        )}
        {job.trending && (
          <span className="tag bg-[#FF6B6B] text-white border-[#121212]">
            <Flame size={11} /> Trending
          </span>
        )}
        <span className="tag"><MapPin size={11} /> {job.location}</span>
        <span className="tag"><Briefcase size={11} /> {job.experience}</span>
        <span className="tag bg-[#A3E6D0]"><IndianRupee size={11} /> {job.salary}</span>
      </div>

      {variant !== "compact" && (
        <p className="text-sm text-[#4A4A4A] line-clamp-2">{job.description}</p>
      )}

      <div className="flex items-center justify-between pt-2 mt-auto">
        <span className="tag">{job.category}</span>
        <Link to={`/jobs/${job.id}`} className="font-bold text-sm hover:underline" data-testid={`view-job-${job.id}`}>
          View Details →
        </Link>
      </div>
    </article>
  );
}