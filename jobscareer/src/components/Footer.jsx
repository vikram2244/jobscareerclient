import { Link } from "react-router-dom";
import { useState } from "react";
import api, { formatError } from "../services/api";
import { toast } from "sonner";

// Custom icons (no lucide-react imports at all)
const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 7L2 7" />
  </svg>
);

const TwitterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ArrowRightIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post("/newsletter", { email });
      toast.success(data.message || "Subscribed!");
      setEmail("");
    } catch (err) {
      toast.error(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#121212] text-[#FAFAFA] mt-24" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Newsletter Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center pb-12 border-b border-white/20">
          <div>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              Ready to launch your career?
            </h2>
            <p className="mt-3 text-white/70 max-w-md">
              Get the freshest job openings delivered to your inbox every week.
            </p>
          </div>

          <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-3" data-testid="newsletter-form">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-white text-[#121212] border-2 border-[#FAFAFA] focus:outline-none"
              data-testid="newsletter-email-input"
            />
            <button type="submit" disabled={loading} className="btn-primary" data-testid="newsletter-submit-btn">
              {loading ? "..." : "Subscribe"}
              <ArrowRightIcon size={16} />
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          <div>
            <h4 className="font-display text-lg mb-3">FresherHire</h4>
            <p className="text-white/60 text-sm">The job portal built for India's next generation of talent.</p>
          </div>

          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-3 text-white/70">For Seekers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-[#FFD836]">All Jobs</Link></li>
              <li><Link to="/categories" className="hover:text-[#FFD836]">Categories</Link></li>
              <li><Link to="/companies" className="hover:text-[#FFD836]">Companies</Link></li>
              <li><Link to="/bookmarks" className="hover:text-[#FFD836]">Saved Jobs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-3 text-white/70">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#FFD836]">About</a></li>
              <li><a href="#" className="hover:text-[#FFD836]">Blog</a></li>
              <li><a href="#" className="hover:text-[#FFD836]">Privacy</a></li>
              <li><a href="#" className="hover:text-[#FFD836]">Terms</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-3 text-white/70">Follow</h4>
            <div className="flex gap-3">
              <a aria-label="Twitter" href="#" className="p-2 border-2 border-white/30 hover:bg-[#FFD836] hover:text-[#121212] hover:border-[#FFD836]">
                <TwitterIcon size={16} />
              </a>
              <a aria-label="GitHub" href="#" className="p-2 border-2 border-white/30 hover:bg-[#FFD836] hover:text-[#121212] hover:border-[#FFD836]">
                <GithubIcon size={16} />
              </a>
              <a aria-label="LinkedIn" href="#" className="p-2 border-2 border-white/30 hover:bg-[#FFD836] hover:text-[#121212] hover:border-[#FFD836]">
                <LinkedinIcon size={16} />
              </a>
              <a aria-label="Mail" href="mailto:hello@fresherhire.com" className="p-2 border-2 border-white/30 hover:bg-[#FFD836] hover:text-[#121212] hover:border-[#FFD836]">
                <MailIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/20 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} FresherHire. All rights reserved.</p>
          <p>Built with grit. Hire with heart.</p>
        </div>
      </div>
    </footer>
  );
}