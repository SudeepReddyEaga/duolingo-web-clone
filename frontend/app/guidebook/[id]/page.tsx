"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { getUserStats, refillHearts } from "@/lib/api";
import { ArrowLeft, Volume2, Shield, Zap, Target, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function GuidebookPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  const phrases = [
    "I haven't traveled solo before, so I'm a little worried.",
    "Will they check my visa at passport control?",
    "Yes, please show your passport to the person at passport control.",
    "This is the farthest away from home I've ever traveled.",
    "The hotel let me change my room yesterday.",
  ];

  const playSpeech = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 md:mb-6">
          {/* Left / Guidebook Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-extrabold text-sm text-[#8097a2] hover:text-white transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>

            {/* Guidebook Header Card with Duo Mascot */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-6 rounded-3xl flex items-center gap-6 shadow-xl">
              {/* Duo Owl Mascot Vector SVG */}
              <div className="w-24 h-24 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  <path d="M20 50 C20 20, 80 20, 80 50 C80 80, 20 80, 20 50 Z" fill="#58cc02" />
                  <circle cx="35" cy="45" r="14" fill="white" />
                  <circle cx="65" cy="45" r="14" fill="white" />
                  <circle cx="35" cy="45" r="6" fill="#131f24" />
                  <circle cx="65" cy="45" r="6" fill="#131f24" />
                  <polygon points="50,52 43,62 57,62" fill="#ffc800" />
                  <ellipse cx="50" cy="72" rx="18" ry="12" fill="#46a302" />
                </svg>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-black text-white">Unit 1 Guidebook</h1>
                <p className="text-xs font-semibold text-[#8097a2]">
                  Explore grammar tips and key phrases for this unit
                </p>
              </div>
            </div>

            {/* Section: KEY PHRASES */}
            <div className="space-y-4 pt-4 border-t-2 border-[#37464f]">
              <div className="text-xs font-black uppercase tracking-wider text-[#1cb0f6]">
                KEY PHRASES
              </div>
              <h2 className="text-xl font-black text-white">Discuss traveling solo</h2>

              {/* Phrase Cards List Matching Image 2 */}
              <div className="space-y-3">
                {phrases.map((phrase, idx) => (
                  <div
                    key={idx}
                    className="bg-[#182730] border-2 border-[#37464f] rounded-2xl p-4 flex items-center gap-4 hover:border-[#1cb0f6] transition shadow-md group cursor-pointer"
                    onClick={() => playSpeech(phrase)}
                  >
                    <button
                      className="p-2 bg-[#1cb0f6] hover:bg-[#1899d6] text-white rounded-xl transition shrink-0 group-hover:scale-105"
                      title="Listen to phrase"
                    >
                      <Volume2 className="w-5 h-5 fill-white" />
                    </button>
                    <p className="font-extrabold text-sm text-white tracking-wide leading-relaxed">
                      {phrase}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Widgets Sidebar (Matching Image 2) */}
          <div className="space-y-6 hidden lg:block">
            {/* Try Super For Free Card */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-black text-[10px] rounded italic">
                  SUPER
                </span>
                <span className="text-3xl animate-pulse">🌌</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-lg text-white">Try Super for free</h3>
                <p className="text-xs text-[#8097a2] font-semibold">
                  No ads, personalized practice, and unlimited Legendary!
                </p>
              </div>
              <button
                onClick={refillHearts}
                className="w-full py-3 bg-[#1cb0f6] text-white font-black text-xs rounded-xl uppercase tracking-wider border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition hover:brightness-110"
              >
                TRY 1 WEEK FREE
              </button>
            </div>

            {/* Unlock Leaderboards Card */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-2xl space-y-3">
              <h3 className="font-black text-base text-white">Unlock Leaderboards!</h3>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#202f36] rounded-2xl border-2 border-[#37464f]">
                  <Shield className="w-6 h-6 text-[#8097a2]" />
                </div>
                <p className="text-xs font-semibold text-[#8097a2]">
                  Complete 2 more lessons to start competing
                </p>
              </div>
            </div>

            {/* Daily Quests Widget */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-white">Daily Quests</h3>
                <span className="text-xs font-black text-[#1cb0f6] cursor-pointer hover:underline">
                  VIEW ALL
                </span>
              </div>

              {/* Quest 1 */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-extrabold text-white">Earn 10 XP</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                        <div className="h-full bg-amber-400 w-full rounded-full" />
                      </div>
                      <span className="text-[10px] font-black text-[#8097a2]">10 / 10</span>
                      <span className="text-sm">🎁</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quest 2 */}
              <div className="space-y-2 pt-2 border-t border-[#37464f]">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-[#58cc02] shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-extrabold text-white">Score 80% or higher in 2 lessons</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                        <div className="h-full bg-amber-400 w-1/2 rounded-full" />
                      </div>
                      <span className="text-[10px] font-black text-[#8097a2]">1 / 2</span>
                      <span className="text-sm">🎁</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quest 3 */}
              <div className="space-y-2 pt-2 border-t border-[#37464f]">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🦉</span>
                  <div className="flex-1">
                    <p className="text-xs font-extrabold text-white">Get 10 in a row correct in 2 lessons</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                        <div className="h-full bg-amber-400 w-1/2 rounded-full" />
                      </div>
                      <span className="text-[10px] font-black text-[#8097a2]">1 / 2</span>
                      <span className="text-sm">🎁</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
