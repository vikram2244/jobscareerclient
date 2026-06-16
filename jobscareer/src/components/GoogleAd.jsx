import { useEffect, useRef } from "react";

export default function GoogleAd({ className = "", slot = "7389994297", format = "auto" }) {
  const adRef = useRef(null);
  const initializedRef = useRef(false);
  
  useEffect(() => {
    // Prevent multiple initializations
    if (initializedRef.current) return;
    
    // Function to initialize the ad
    const initAd = () => {
      if (!adRef.current || initializedRef.current) return;
      
      // Check if parent has width
      const parent = adRef.current.parentElement;
      if (parent && parent.offsetWidth === 0) {
        // Retry after a short delay
        setTimeout(initAd, 200);
        return;
      }
      
      try {
        // Push the ad
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        initializedRef.current = true;
      } catch (err) {
        // Silently fail for "already have ads" errors
        if (!err.message?.includes("already have ads")) {
          console.warn("AdSense error:", err.message);
        } else {
          initializedRef.current = true;
        }
      }
    };
    
    // Initialize after a short delay
    const timer = setTimeout(initAd, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Set different styles based on format
  const getAdStyles = () => {
    if (format === "square") {
      return {
        display: "block",
        width: "100%",
        maxWidth: "336px",
        height: "280px",
        margin: "0 auto"
      };
    }
    return {
      display: "block",
      width: "100%"
    };
  };

  // Set different ad format attributes
  const getAdFormat = () => {
    if (format === "square") {
      return "rectangle";
    }
    return format;
  };

  return (
    <ins
      ref={adRef}
      className={`adsbygoogle ${className}`}
      style={getAdStyles()}
      data-ad-client="ca-pub-3065999244917791"
      data-ad-slot={slot}
      data-ad-format={getAdFormat()}
      data-full-width-responsive={format !== "square" ? "true" : "false"}
    ></ins>
  );
}