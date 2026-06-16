import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Briefcase, Menu, X, Bookmark, LogOut, ShieldCheck, User, Home, Briefcase as JobIcon, Building2, Tags } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useBookmarks } from "../context/BookmarkContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { bookmarks } = useBookmarks();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const loc = useLocation();

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { to: "/", label: "Home", icon: <Home size={16} /> },
    { to: "/jobs", label: "Jobs", icon: <JobIcon size={16} /> },
    { to: "/companies", label: "Companies", icon: <Building2 size={16} /> },
    { to: "/categories", label: "Categories", icon: <Tags size={16} /> },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
      setOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const isActive = (path) => {
    if (path === "/") return loc.pathname === path;
    return loc.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-md bg-[#FAFAFA]/95 backdrop-blur-sm" : "bg-[#FAFAFA]"
      } border-b-2 border-[#121212]`}
      data-testid="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-2 group" 
          data-testid="logo-link"
        >
          <div className="bg-[#FFD836] border-2 border-[#121212] w-9 h-9 flex items-center justify-center transition-transform group-hover:scale-105">
            <Briefcase size={20} strokeWidth={3} />
          </div>
          <span className="font-display text-xl hidden sm:inline-block">
            FresherHire
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className={`px-3 py-2 font-bold text-sm hover:bg-[#F3F0E6] transition-all flex items-center gap-2 ${
                isActive(l.to) ? "bg-[#FFD836] border-2 border-[#121212]" : ""
              }`}
            >
              {l.icon}
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-2">
          {/* Bookmarks */}
          <Link
            to="/bookmarks"
            className="relative p-2 border-2 border-[#121212] bg-white shadow-[3px_3px_0_0_#121212] hover:-translate-y-0.5 transition-all"
            data-testid="bookmarks-link"
            aria-label="Bookmarks"
          >
            <Bookmark size={18} strokeWidth={2.5} />
            {bookmarks.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#FF6B6B] text-white text-xs font-bold border-2 border-[#121212] w-5 h-5 flex items-center justify-center rounded-full">
                {bookmarks.length}
              </span>
            )}
          </Link>

          {/* User Section */}
          {user ? (
            <>
              {user.role === "admin" && (
                <Link 
                  to="/admin" 
                  className="btn-secondary text-sm flex items-center gap-2"
                  data-testid="admin-link"
                >
                  <ShieldCheck size={16} /> Admin
                </Link>
              )}
              <div className="relative group">
                <button
                  className="btn-ghost text-sm flex items-center gap-2"
                  data-testid="user-menu-btn"
                >
                  <div className="w-8 h-8 bg-[#FFD836] border-2 border-[#121212] rounded-full flex items-center justify-center font-bold">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="hidden lg:inline">{user.name?.split(" ")[0]}</span>
                </button>
              </div>
              <button
                className="btn-ghost text-sm flex items-center gap-1 hover:text-red-600 transition-colors"
                onClick={handleLogout}
                data-testid="logout-btn"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm" data-testid="login-link">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-sm flex items-center gap-2" data-testid="register-link">
                <User size={14} /> Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 border-2 border-[#121212] bg-white hover:bg-[#FFD836] transition-colors"
          onClick={() => setOpen((v) => !v)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div 
          className="md:hidden border-t-2 border-[#121212] bg-[#FAFAFA] px-4 py-3 flex flex-col gap-2 animate-slideDown"
          data-testid="mobile-menu"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-2 font-bold border-2 border-[#121212] flex items-center gap-3 ${
                isActive(l.to) ? "bg-[#FFD836]" : "bg-white"
              }`}
              onClick={() => setOpen(false)}
            >
              {l.icon}
              {l.label}
            </Link>
          ))}
          
          <Link
            to="/bookmarks"
            className="px-3 py-2 font-bold border-2 border-[#121212] bg-white flex items-center justify-between"
            onClick={() => setOpen(false)}
          >
            <span className="flex items-center gap-3">
              <Bookmark size={18} />
              Bookmarks
            </span>
            {bookmarks.length > 0 && (
              <span className="bg-[#FF6B6B] text-white text-xs font-bold px-2 py-1 rounded-full">
                {bookmarks.length}
              </span>
            )}
          </Link>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="btn-secondary text-sm flex items-center justify-center gap-2"
                  onClick={() => setOpen(false)}
                >
                  <ShieldCheck size={16} /> Admin Dashboard
                </Link>
              )}
              <div className="flex items-center justify-between px-3 py-2 bg-[#F3F0E6] border-2 border-[#121212]">
                <span className="font-bold">
                  👋 Hello, {user.name?.split(" ")[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 font-bold"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn-ghost text-center py-2 border-2 border-[#121212]"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn-primary text-center flex items-center justify-center gap-2"
                onClick={() => setOpen(false)}
              >
                <User size={14} /> Sign up
              </Link>
            </>
          )}
        </div>
      )}

      {/* Add animation keyframes to your global CSS */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </header>
  );
}