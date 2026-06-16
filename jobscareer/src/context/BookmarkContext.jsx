import { createContext, useContext, useEffect, useState } from "react";

const BookmarkContext = createContext(null);

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bookmarks") || "[]");
    } catch {
      return [];
    }
  });
  const [recent, setRecent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recent") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("recent", JSON.stringify(recent));
  }, [recent]);

  const toggleBookmark = (job) => {
    setBookmarks((prev) => {
      const exists = prev.find((j) => j.id === job.id);
      if (exists) return prev.filter((j) => j.id !== job.id);
      return [{ id: job.id, title: job.title, company: job.company, logo: job.logo }, ...prev];
    });
  };

  const isBookmarked = (id) => bookmarks.some((j) => j.id === id);

  const addRecent = (job) => {
    setRecent((prev) => {
      const filtered = prev.filter((j) => j.id !== job.id);
      return [{ id: job.id, title: job.title, company: job.company, logo: job.logo }, ...filtered].slice(0, 6);
    });
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, recent, toggleBookmark, isBookmarked, addRecent }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  return useContext(BookmarkContext);
}