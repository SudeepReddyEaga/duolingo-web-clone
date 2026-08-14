"use client";

import React from "react";

interface FlagIconProps {
  code: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function FlagIcon({ code, size = "md", className = "" }: FlagIconProps) {
  // Dimensions
  const sizeClasses = {
    sm: "w-7 h-5 rounded-md text-xs",
    md: "w-9 h-6 rounded-lg text-sm",
    lg: "w-11 h-7 rounded-xl text-base",
  }[size];

  // Base styling for 3D Duolingo-style rounded rectangle flag badge
  const baseStyle = `inline-flex items-center justify-center overflow-hidden border-2 border-white/30 shadow-md shrink-0 select-none ${sizeClasses} ${className}`;

  switch (code.toLowerCase()) {
    case "hi":
    case "te":
      // India Flag 🇮🇳 (Hindi / Telugu)
      return (
        <div className={baseStyle} title="India (Hindi / Telugu)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="8" y="0" fill="#FF9933" />
            <rect width="36" height="8" y="8" fill="#FFFFFF" />
            <rect width="36" height="8" y="16" fill="#138808" />
            {/* Ashoka Chakra */}
            <circle cx="18" cy="12" r="3.2" fill="none" stroke="#000080" strokeWidth="0.8" />
            <circle cx="18" cy="12" r="0.8" fill="#000080" />
            {[...Array(12)].map((_, i) => (
              <line
                key={i}
                x1="18"
                y1="12"
                x2={18 + 3.2 * Math.cos((i * Math.PI) / 6)}
                y2={12 + 3.2 * Math.sin((i * Math.PI) / 6)}
                stroke="#000080"
                strokeWidth="0.5"
              />
            ))}
          </svg>
        </div>
      );

    case "en":
      // USA Flag 🇺🇸 (English)
      return (
        <div className={baseStyle} title="USA (English)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            {/* 7 Red & White Stripes */}
            <rect width="36" height="3.43" y="0" fill="#B22234" />
            <rect width="36" height="3.43" y="3.43" fill="#FFFFFF" />
            <rect width="36" height="3.43" y="6.86" fill="#B22234" />
            <rect width="36" height="3.43" y="10.29" fill="#FFFFFF" />
            <rect width="36" height="3.43" y="13.72" fill="#B22234" />
            <rect width="36" height="3.43" y="17.15" fill="#FFFFFF" />
            <rect width="36" height="3.43" y="20.58" fill="#B22234" />
            {/* Canton */}
            <rect width="15" height="13.72" y="0" x="0" fill="#3C3B6E" />
            {/* Stars representation */}
            <circle cx="3.5" cy="3.5" r="1" fill="#FFFFFF" />
            <circle cx="7.5" cy="3.5" r="1" fill="#FFFFFF" />
            <circle cx="11.5" cy="3.5" r="1" fill="#FFFFFF" />
            <circle cx="5.5" cy="7" r="1" fill="#FFFFFF" />
            <circle cx="9.5" cy="7" r="1" fill="#FFFFFF" />
            <circle cx="3.5" cy="10.5" r="1" fill="#FFFFFF" />
            <circle cx="7.5" cy="10.5" r="1" fill="#FFFFFF" />
            <circle cx="11.5" cy="10.5" r="1" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "es":
      // Spain Flag 🇪🇸 (Spanish)
      return (
        <div className={baseStyle} title="Spain (Spanish)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="6" y="0" fill="#AA152B" />
            <rect width="36" height="12" y="6" fill="#F1BF00" />
            <rect width="36" height="6" y="18" fill="#AA152B" />
            {/* Coat of arms emblem representation */}
            <rect width="4" height="5" x="8" y="9.5" fill="#AA152B" rx="1" />
          </svg>
        </div>
      );

    case "fr":
      // France Flag 🇫🇷 (French)
      return (
        <div className={baseStyle} title="France (French)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="12" height="24" x="0" fill="#002395" />
            <rect width="12" height="24" x="12" fill="#FFFFFF" />
            <rect width="12" height="24" x="24" fill="#ED2939" />
          </svg>
        </div>
      );

    case "de":
      // Germany Flag 🇩🇪 (German)
      return (
        <div className={baseStyle} title="Germany (German)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="8" y="0" fill="#000000" />
            <rect width="36" height="8" y="8" fill="#DD0000" />
            <rect width="36" height="8" y="16" fill="#FFCC00" />
          </svg>
        </div>
      );

    case "ja":
      // Japan Flag 🇯🇵 (Japanese)
      return (
        <div className={baseStyle} title="Japan (Japanese)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#FFFFFF" />
            <circle cx="18" cy="12" r="6" fill="#BC002D" />
          </svg>
        </div>
      );

    case "ko":
      // South Korea Flag 🇰🇷 (Korean)
      return (
        <div className={baseStyle} title="South Korea (Korean)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#FFFFFF" />
            {/* Taegeuk Circle */}
            <circle cx="18" cy="12" r="5" fill="#CD2E3A" />
            <path d="M 13 12 A 2.5 2.5 0 0 0 18 12 A 2.5 2.5 0 0 1 23 12 A 5 5 0 0 1 13 12 Z" fill="#0047A0" />
          </svg>
        </div>
      );

    case "it":
      // Italy Flag 🇮🇹 (Italian)
      return (
        <div className={baseStyle} title="Italy (Italian)">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="12" height="24" x="0" fill="#009246" />
            <rect width="12" height="24" x="12" fill="#FFFFFF" />
            <rect width="12" height="24" x="24" fill="#CE2B37" />
          </svg>
        </div>
      );

    case "uk":
      // Ukraine Flag 🇺🇦
      return (
        <div className={baseStyle} title="Ukraine">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="12" y="0" fill="#0057B7" />
            <rect width="36" height="12" y="12" fill="#FFD700" />
          </svg>
        </div>
      );

    case "sv":
      // Sweden Flag 🇸🇪
      return (
        <div className={baseStyle} title="Sweden">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#006AA7" />
            <rect width="5" height="24" x="11" fill="#FECC00" />
            <rect width="36" height="5" y="9.5" fill="#FECC00" />
          </svg>
        </div>
      );

    case "pl":
      // Poland Flag 🇵🇱
      return (
        <div className={baseStyle} title="Poland">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="12" y="0" fill="#FFFFFF" />
            <rect width="36" height="12" y="12" fill="#DC143C" />
          </svg>
        </div>
      );

    case "el":
      // Greece Flag 🇬🇷
      return (
        <div className={baseStyle} title="Greece">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#0D5EAF" />
            <rect width="36" height="2.66" y="2.66" fill="#FFFFFF" />
            <rect width="36" height="2.66" y="8" fill="#FFFFFF" />
            <rect width="36" height="2.66" y="13.33" fill="#FFFFFF" />
            <rect width="36" height="2.66" y="18.66" fill="#FFFFFF" />
            <rect width="13.33" height="13.33" x="0" y="0" fill="#0D5EAF" />
            <rect width="13.33" height="2.66" y="5.33" fill="#FFFFFF" />
            <rect width="2.66" height="13.33" x="5.33" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "vi":
      // Vietnam Flag 🇻🇳
      return (
        <div className={baseStyle} title="Vietnam">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#DA251D" />
            <polygon points="18,4 20.5,11 28,11 22,15.5 24,22.5 18,18 12,22.5 14,15.5 8,11 15.5,11" fill="#FFFF00" />
          </svg>
        </div>
      );

    case "ga":
      // Ireland Flag 🇮🇪
      return (
        <div className={baseStyle} title="Ireland">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="12" height="24" x="0" fill="#169B62" />
            <rect width="12" height="24" x="12" fill="#FFFFFF" />
            <rect width="12" height="24" x="24" fill="#FF883E" />
          </svg>
        </div>
      );

    case "he":
      // Israel Flag 🇮🇱
      return (
        <div className={baseStyle} title="Israel">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#FFFFFF" />
            <rect width="36" height="3" y="3" fill="#0038B8" />
            <rect width="36" height="3" y="18" fill="#0038B8" />
            <polygon points="18,8 21,14 15,14" fill="none" stroke="#0038B8" strokeWidth="1" />
            <polygon points="18,16 21,10 15,10" fill="none" stroke="#0038B8" strokeWidth="1" />
          </svg>
        </div>
      );

    case "ar":
      // Saudi Arabia Flag 🇸🇦
      return (
        <div className={baseStyle} title="Saudi Arabia">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#006C35" />
            <rect width="16" height="2" x="10" y="15" fill="#FFFFFF" rx="1" />
          </svg>
        </div>
      );

    case "pt":
      // Portugal / Brazil Flag 🇵🇹
      return (
        <div className={baseStyle} title="Portugal">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="14" height="24" x="0" fill="#046A38" />
            <rect width="22" height="24" x="14" fill="#DA291C" />
            <circle cx="14" cy="12" r="4" fill="#FFC72C" />
          </svg>
        </div>
      );

    case "tr":
      // Turkey Flag 🇹🇷
      return (
        <div className={baseStyle} title="Turkey">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="24" fill="#E30A17" />
            <circle cx="16" cy="12" r="5" fill="#FFFFFF" />
            <circle cx="17.5" cy="12" r="4" fill="#E30A17" />
          </svg>
        </div>
      );

    case "nl":
      // Netherlands Flag 🇳🇱
      return (
        <div className={baseStyle} title="Netherlands">
          <svg viewBox="0 0 36 24" className="w-full h-full object-cover">
            <rect width="36" height="8" y="0" fill="#AE1C28" />
            <rect width="36" height="8" y="8" fill="#FFFFFF" />
            <rect width="36" height="8" y="16" fill="#21468B" />
          </svg>
        </div>
      );

    case "chess":
      // Chess Badge ♟️
      return (
        <div className={`${baseStyle} bg-gradient-to-br from-indigo-700 to-purple-900 border-indigo-400`} title="Chess">
          <span className="text-sm">♟️</span>
        </div>
      );

    case "math":
      // Math Badge 🧮
      return (
        <div className={`${baseStyle} bg-gradient-to-br from-cyan-600 to-blue-800 border-cyan-400`} title="Math">
          <span className="text-sm font-black text-white">∑</span>
        </div>
      );

    default:
      return (
        <div className={`${baseStyle} bg-[#202f36] text-white`} title={code}>
          <span className="text-xs font-black uppercase">{code.slice(0, 2)}</span>
        </div>
      );
  }
}
