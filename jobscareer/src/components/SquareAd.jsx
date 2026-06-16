// SquareAd.jsx
import React from 'react';
import AdSlot from './AdSlot';

export default function SquareAd({ position = "sidebar", className = "" }) {
  return (
    <div className={`square-ad-container ${className}`} style={{ 
      maxWidth: "336px", 
      margin: "0 auto",
      minHeight: "280px"
    }}>
      <AdSlot 
        position={position} 
        adFormat="square"
        className="w-full"
      />
    </div>
  );
}