import { useEffect } from "react";

export default function useSEO({ title, description, image }) {
  useEffect(() => {
    if (title) document.title = `${title} | FresherHire`;
    const set = (name, content, property = false) => {
      if (!content) return;
      const sel = property ? `meta[property='${name}']` : `meta[name='${name}']`;
      let tag = document.querySelector(sel);
      if (!tag) {
        tag = document.createElement("meta");
        if (property) tag.setAttribute("property", name);
        else tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    set("description", description);
    set("og:title", title, true);
    set("og:description", description, true);
    set("og:image", image, true);
    set("twitter:card", "summary_large_image");
    set("twitter:title", title);
    set("twitter:description", description);
  }, [title, description, image]);
}