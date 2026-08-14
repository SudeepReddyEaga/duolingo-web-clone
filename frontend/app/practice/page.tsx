"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import RightSidebar from "@/components/RightSidebar";
import { getUserStats, refillHearts } from "@/lib/api";
import Link from "next/link";
import { Mic, Headphones, BookOpen, RefreshCw } from "lucide-react";

export default function PracticePage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Main Practice Content Area - matching Screenshot 5 */}
          <div className="flex-1 space-y-8">
            <h1 className="text-xl font-black text-white">Today&apos;s Review</h1>

            {/* Top Super Banner: Perfect Pronunciation - matching Screenshot 5 */}
            <div className="bg-gradient-to-r from-[#0d2a45] via-[#1f1d5e] to-[#451055] border-2 border-[#37464f] p-6 rounded-3xl shadow-xl flex items-center justify-between relative overflow-hidden">
              <div className="space-y-3 max-w-md z-10">
                <span className="px-2.5 py-0.5 bg-gradient-to-r from-teal-400 to-indigo-500 text-white font-black text-[10px] rounded italic uppercase tracking-wider">
                  SUPER
                </span>
                <h2 className="text-xl font-black text-white">Perfect Pronunciation</h2>
                <p className="text-xs font-semibold text-[#8097a2] leading-relaxed">
                  Finish this session to build confidence with speaking!
                </p>
                <button
                  onClick={() => alert("Practice session unlocked!")}
                  className="px-6 py-2.5 bg-white hover:bg-gray-100 text-black font-black text-xs rounded-xl uppercase tracking-wider shadow-md transition"
                >
                  UNLOCK
                </button>
              </div>

              {/* Girl Character Silhouette - matching Screenshot 5 */}
              <div className="w-28 h-28 flex items-center justify-center text-6xl shrink-0 drop-shadow-xl animate-bounce">
                👧🏻
              </div>
            </div>

            {/* Section 1: Conversation - matching Screenshot 5 */}
            <div className="space-y-4">
              <h2 className="text-lg font-black text-white">Conversation</h2>

              <div className="space-y-4">
                {/* Speak */}
                <Link
                  href="/lesson/1"
                  className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4 hover:border-[#1cb0f6] transition group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base text-white group-hover:text-[#1cb0f6] transition">Speak</h3>
                      <span className="px-2 py-0.5 bg-[#ce82ff]/20 text-[#ce82ff] font-black text-[10px] rounded italic uppercase">
                        SUPER
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">
                      Improve your speaking skills with these phrases
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#58cc02]/20 border-2 border-[#58cc02] flex items-center justify-center text-[#58cc02] shrink-0">
                    <Mic className="w-6 h-6" />
                  </div>
                </Link>

                {/* Listen */}
                <Link
                  href="/sounds"
                  className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4 hover:border-[#1cb0f6] transition group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base text-white group-hover:text-[#1cb0f6] transition">Listen</h3>
                      <span className="px-2 py-0.5 bg-[#ce82ff]/20 text-[#ce82ff] font-black text-[10px] rounded italic uppercase">
                        SUPER
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">
                      Boost your Listening skills with an audio-only session
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#ff4b4b]/20 border-2 border-[#ff4b4b] flex items-center justify-center text-[#ff4b4b] shrink-0">
                    <Headphones className="w-6 h-6" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Section 2: Your collections - matching Screenshot 5 */}
            <div className="space-y-4">
              <h2 className="text-lg font-black text-white">Your collections</h2>

              <div className="space-y-4">
                {/* Stories */}
                <Link
                  href="/lesson/1"
                  className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4 hover:border-[#1cb0f6] transition group"
                >
                  <div className="space-y-1">
                    <h3 className="font-black text-base text-white group-hover:text-[#1cb0f6] transition">Stories</h3>
                    <p className="text-xs font-semibold text-[#8097a2]">
                      Reread a story to review words in context
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#ce82ff]/20 border-2 border-[#ce82ff] flex items-center justify-center text-[#ce82ff] shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                </Link>

                {/* All mistakes reviewed! */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-base text-white">All mistakes reviewed!</h3>
                      <span className="px-2 py-0.5 bg-[#ce82ff]/20 text-[#ce82ff] font-black text-[10px] rounded italic uppercase">
                        SUPER
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">
                      Come back later to practice as you make more progress
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center text-amber-400 shrink-0">
                    <RefreshCw className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar on Practice Page - matching Screenshot 5 */}
          <div className="space-y-6 hidden lg:block w-80 shrink-0">
            <RightSidebar />

            {/* Ad Banner Card - matching Screenshot 5 */}
            <div className="bg-white text-black p-5 rounded-3xl shadow-xl space-y-4 text-center">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">AD</div>
              <div className="space-y-2">
                <div className="text-2xl">🎓</div>
                <h4 className="font-black text-base text-gray-800">Congratulations!</h4>
                <p className="text-xs text-gray-600 font-semibold leading-relaxed">
                  You&apos;ve been invited to join the AI Certificate Program.
                </p>
              </div>

              <div className="bg-gray-100 p-3 rounded-2xl space-y-1">
                <div className="font-black text-xs text-gray-900">28-Day AI Challenge</div>
                <div className="text-[11px] text-gray-500 font-bold">Coursiv</div>
              </div>

              <button className="w-full py-2.5 bg-[#1cb0f6] text-white font-extrabold text-xs rounded-xl uppercase tracking-wider shadow">
                LEARN MORE &gt;
              </button>

              <div className="pt-2 border-t border-gray-100">
                <span className="text-[10px] font-black text-[#1cb0f6] hover:underline cursor-pointer uppercase">
                  REMOVE ADS
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
