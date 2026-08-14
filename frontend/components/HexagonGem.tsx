"use client";

import React from "react";

interface HexagonGemProps {
  className?: string;
  size?: number;
}

export default function HexagonGem({ className = "w-6 h-6", size }: HexagonGemProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-md shrink-0 select-none ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Main Outer Hexagon Body - Blue Fill (#1cb0f6) & Thick White Border (#ffffff) */}
      <polygon
        points="12 2, 21 7, 21 17, 12 22, 3 17, 3 7"
        fill="#1cb0f6"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      
      {/* Top Highlight Facet */}
      <polygon
        points="12 3.5, 19.5 7.7, 12 12, 4.5 7.7"
        fill="#ffffff"
        opacity="0.45"
      />

      {/* Right Shade Facet */}
      <polygon
        points="12 12, 19.5 7.7, 19.5 16.3"
        fill="#0084c7"
        opacity="0.35"
      />

      {/* Center Hexagon Core Highlight */}
      <polygon
        points="12 7, 16 9.3, 16 14.7, 12 17, 8 14.7, 8 9.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1"
        opacity="0.7"
      />
    </svg>
  );
}
