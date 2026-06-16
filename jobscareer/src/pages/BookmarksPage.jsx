import { Link } from "react-router-dom";
import { useBookmarks } from "../context/BookmarkContext";
import { Bookmark, Trash2 } from "lucide-react";
import useSEO from "../hooks/useSEO";

export default function BookmarksPage() {
  useSEO({ title: "Saved Jobs" });
  const { bookmarks, toggleBookmark } = useBookmarks();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8" data-testid="bookmarks-page">
      <h1 className="font-display text-3xl sm:text-4xl flex items-center gap-3">
        <span className="bg-[#FFD836] border-2 border-[#121212] p-2 inline-flex"><Bookmark size={20} /></span>
        Saved jobs
      </h1>
      {bookmarks.length === 0 ? (
        <div className="brutal bg-white p-12 text-center mt-8">
          <p className="text-[#4A4A4A]">No saved jobs yet. Click the bookmark icon on any job to save it.</p>
          <Link to="/jobs" className="btn-primary mt-4 inline-flex text-sm">Browse jobs</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          {bookmarks.map((j) => (
            <div key={j.id} className="brutal bg-white p-5 flex items-center gap-3">
              {j.logo ? <img src={j.logo} className="w-12 h-12 border-2 border-[#121212]" alt={j.company} /> : <div className="w-12 h-12 bg-[#FFD836] border-2 border-[#121212]" />}
              <div className="flex-1 min-w-0">
                <Link to={`/jobs/${j.id}`} className="font-display block truncate hover:underline">{j.title}</Link>
                <p className="text-sm text-[#4A4A4A] truncate">{j.company}</p>
              </div>
              <button onClick={() => toggleBookmark(j)} className="p-2 border-2 border-[#121212] bg-white hover:bg-[#FF6B6B] hover:text-white" aria-label="Remove">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}