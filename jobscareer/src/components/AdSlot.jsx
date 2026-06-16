import { useEffect, useState } from "react";
// import api from "../services/api";

export default function AdSlot({ position = "sidebar", label, className = "" }) {
  const [ad, setAd] = useState(null);

  // useEffect(() => {
  //   let mounted = true;
  //   api.get(`/ads?position=${position}`).then(({ data }) => {
  //     if (mounted && data.length) setAd(data[Math.floor(Math.random() * data.length)]);
  //   }).catch(() => {});
  //   return () => { mounted = false; };
  // }, [position]);

  if (ad) {
    return (
      <a
        href={ad.redirect_url}
        target="_blank"
        rel="noreferrer"
        className={`ad-slot block brutal brutal-hover bg-white ${className}`}
        data-testid={`ad-${position}`}
      >
        <img src={ad.image} alt={ad.title || "Advertisement"} />
        <span className="absolute top-1 left-1 bg-[#FFD836] border-2 border-[#121212] px-1.5 py-0.5 text-[10px] font-bold tracking-widest">SPONSORED</span>
      </a>
    );
  }

  return (
    <div className={`ad-slot ${className}`} data-testid={`ad-placeholder-${position}`}>
      {label || `Advertisement · ${position}`}
    </div>
  );
}