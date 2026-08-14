"use client";

import Link from "next/link";
import { refillHearts } from "@/lib/api";

interface RightSidebarProps {
  onRefillHearts?: () => void;
}

export default function RightSidebar({ onRefillHearts }: RightSidebarProps) {
  const handleRefill = async () => {
    if (onRefillHearts) {
      onRefillHearts();
    } else {
      try {
        await refillHearts();
        alert("Hearts refilled to 5!");
      } catch (err: any) {
        alert(err.message || "Failed to refill hearts");
      }
    }
  };

  return (
    <aside className="space-y-8 hidden lg:block w-96 shrink-0 pb-12">
      {/* Super Duolingo Card */}
      <div className="bg-[#182730] border-2 border-[#37464f] p-7 rounded-3xl space-y-5 relative overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#ce82ff] text-white font-black text-xs rounded italic tracking-wider shadow-sm uppercase">
            SUPER
          </span>
          {/* Flying Cosmic Super Duo Mascot SVG */}
          <div className="w-16 h-16 relative animate-pulse">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
              <path d="M20 50 C20 20, 80 20, 80 50 C80 80, 20 80, 20 50 Z" fill="url(#superGlow)" />
              <defs>
                <linearGradient id="superGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7f00ff" />
                  <stop offset="100%" stopColor="#e100ff" />
                </linearGradient>
              </defs>
              <circle cx="36" cy="45" r="12" fill="white" />
              <circle cx="64" cy="45" r="12" fill="white" />
              <circle cx="36" cy="45" r="5" fill="#131f24" />
              <circle cx="64" cy="45" r="5" fill="#131f24" />
              <polygon points="50,52 44,60 56,60" fill="#ffc800" />
              <ellipse cx="50" cy="72" rx="16" ry="10" fill="#a552e6" />
            </svg>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-extrabold text-lg text-white">Try Super for free</h3>
          <p className="text-sm text-[#8097a2] font-semibold leading-relaxed">
            No ads, personalized practice, and unlimited Legendary!
          </p>
        </div>

        <button
          onClick={handleRefill}
          className="w-full py-4 bg-[#4b5eff] hover:bg-[#3c4ddb] text-white font-black text-sm rounded-2xl uppercase tracking-wider border-b-4 border-[#3240be] active:border-b-0 active:translate-y-1 transition shadow-lg"
        >
          TRY 1 WEEK FREE
        </button>
      </div>

      {/* Unlock Leaderboards Card */}
      <div className="bg-[#182730] border-2 border-[#37464f] p-7 rounded-3xl space-y-4 shadow-xl">
        <h3 className="font-extrabold text-lg text-white">Unlock Leaderboards!</h3>
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-[#202f36] border-2 border-[#37464f] rounded-2xl flex items-center justify-center text-2xl shrink-0">
            🔒
          </div>
          <p className="text-sm font-semibold text-[#8097a2] leading-relaxed">
            Complete 2 more lessons to start competing
          </p>
        </div>
      </div>

      {/* Daily Quests Widget */}
      <div className="bg-[#182730] border-2 border-[#37464f] p-7 rounded-3xl space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-lg text-white">Daily Quests</h3>
          <Link href="/quests" className="text-sm font-black text-[#1cb0f6] hover:underline uppercase tracking-wider">
            VIEW ALL
          </Link>
        </div>

        {/* Quest 1 - Gold Lightning */}
        <div className="space-y-3 py-1">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xl shrink-0">
              ⚡
            </div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-white">Earn 20 XP</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-4 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                  <div className="h-full bg-[#8097a2]/30 w-0 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-black text-white leading-none">0 / 20</span>
                  </div>
                </div>
                <span className="text-xl shrink-0">📦</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quest 2 - Target */}
        <div className="space-y-3 pt-4 border-t border-[#37464f]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#58cc02]/20 border border-[#58cc02]/40 flex items-center justify-center text-[#58cc02] text-xl shrink-0">
              🎯
            </div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-white">Score 80% or higher in 2 lessons</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-4 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                  <div className="h-full bg-[#8097a2]/30 w-0 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-black text-white leading-none">0 / 2</span>
                  </div>
                </div>
                <span className="text-xl shrink-0">📦</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quest 3 - Duo Owl */}
        <div className="space-y-3 pt-4 border-t border-[#37464f]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#58cc02]/20 border border-[#58cc02]/40 flex items-center justify-center text-[#58cc02] text-xl shrink-0">
              🦉
            </div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-white">Get 10 in a row correct in 2 lessons</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-4 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                  <div className="h-full bg-[#8097a2]/30 w-0 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-black text-white leading-none">0 / 2</span>
                  </div>
                </div>
                <span className="text-xl shrink-0">📦</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Discover More Card */}
      <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl overflow-hidden shadow-xl space-y-0">
        <div className="bg-[#e5efff] p-5 font-black text-base text-[#131f24]">
          Discover more
        </div>

        <div className="divide-y divide-[#e5e5e5] bg-white text-[#4b4b4b] font-bold text-sm">
          <a href="#" className="flex items-center justify-between p-4.5 hover:bg-gray-100 transition px-5">
            <span>Foreign Language Study</span>
            <span className="text-gray-400 font-extrabold text-base">›</span>
          </a>
          <a href="#" className="flex items-center justify-between p-4.5 hover:bg-gray-100 transition px-5">
            <span>History</span>
            <span className="text-gray-400 font-extrabold text-base">›</span>
          </a>
          <a href="#" className="flex items-center justify-between p-4.5 hover:bg-gray-100 transition px-5">
            <span className="truncate">Foreign Language Resou...</span>
            <span className="text-gray-400 font-extrabold text-base">›</span>
          </a>
        </div>

        <div className="p-4 text-center bg-[#182730]">
          <button className="text-sm font-black text-[#1cb0f6] hover:underline uppercase tracking-wider">
            REMOVE ADS
          </button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold text-[#8097a2] uppercase tracking-wider px-3 pt-4">
        <a href="#" className="hover:text-white transition">ABOUT</a>
        <a href="#" className="hover:text-white transition">BLOG</a>
        <a href="#" className="hover:text-white transition">STORE</a>
        <a href="#" className="hover:text-white transition">EFFICACY</a>
        <a href="#" className="hover:text-white transition">CAREERS</a>
        <a href="#" className="hover:text-white transition">INVESTORS</a>
        <a href="#" className="hover:text-white transition">TERMS</a>
        <a href="#" className="hover:text-white transition">PRIVACY</a>
      </div>
    </aside>
  );
}

