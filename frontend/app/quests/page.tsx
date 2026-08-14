"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { getUserStats, refillHearts } from "@/lib/api";
import { Clock } from "lucide-react";

export default function QuestsPage() {
  const [stats, setStats] = useState<any>(null);
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Main Quests Column - matching Screenshots 2 & 3 */}
          <div className="flex-1 space-y-8">
            {/* Top August Quest Banner - matching Screenshot 3 */}
            <div className="bg-[#58cc02] border-b-4 border-[#46a302] p-6 rounded-3xl text-white shadow-xl relative overflow-hidden space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-white/20 text-white font-extrabold text-xs rounded-lg uppercase tracking-wider">
                  AUGUST
                </span>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-black">August Quest</h1>
                <div className="flex items-center gap-1.5 text-white/90 text-xs font-bold">
                  <Clock className="w-4 h-4" />
                  <span>17 DAYS</span>
                </div>
              </div>

              {/* Progress Container inside August Quest */}
              <div className="bg-[#182730] p-4 rounded-2xl border-2 border-[#37464f] flex items-center justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <p className="text-xs font-extrabold text-white">Complete 20 quests</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3.5 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                      <div className="h-full bg-amber-400 w-1/20 rounded-full flex items-center justify-center">
                        <span className="text-[9px] font-black text-black leading-none">1 / 20</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bear Saxophone Mascot Badge */}
                <div className="w-12 h-12 rounded-full bg-[#58cc02] border-2 border-white flex items-center justify-center text-2xl shrink-0 shadow-md">
                  🐻
                </div>
              </div>
            </div>

            {/* Daily Quests Section - matching Screenshot 3 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white">Daily Quests</h2>
                <div className="flex items-center gap-1.5 text-amber-500 font-extrabold text-xs">
                  <Clock className="w-4 h-4" />
                  <span>23 HOURS</span>
                </div>
              </div>

              <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl p-5 space-y-4 shadow-xl">
                {/* Quest 1 */}
                <div className="flex items-center gap-4 py-2">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xl shrink-0">
                    ✦
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-extrabold text-white">Earn 10 XP</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-3.5 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                        <div className="h-full bg-amber-400 w-full rounded-full flex items-center justify-center">
                          <span className="text-[9px] font-black text-black leading-none">10 / 10</span>
                        </div>
                      </div>
                      <span className="text-xl shrink-0">📦</span>
                    </div>
                  </div>
                </div>

                {/* Quest 2 */}
                <div className="flex items-center gap-4 py-2 border-t border-[#37464f]">
                  <div className="w-10 h-10 rounded-2xl bg-[#58cc02]/20 border border-[#58cc02]/40 flex items-center justify-center text-[#58cc02] text-xl shrink-0">
                    🎯
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-extrabold text-white">Score 80% or higher in 2 lessons</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-3.5 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                        <div className="h-full bg-amber-400 w-1/2 rounded-full flex items-center justify-center">
                          <span className="text-[9px] font-black text-black leading-none">1 / 2</span>
                        </div>
                      </div>
                      <span className="text-xl shrink-0">📦</span>
                    </div>
                  </div>
                </div>

                {/* Quest 3 */}
                <div className="flex items-center gap-4 py-2 border-t border-[#37464f]">
                  <div className="w-10 h-10 rounded-2xl bg-[#58cc02]/20 border border-[#58cc02]/40 flex items-center justify-center text-[#58cc02] text-xl shrink-0">
                    🦉
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-extrabold text-white">Get 10 in a row correct in 2 lessons</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-3.5 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f] p-0.5">
                        <div className="h-full bg-amber-400 w-1/2 rounded-full flex items-center justify-center">
                          <span className="text-[9px] font-black text-black leading-none">1 / 2</span>
                        </div>
                      </div>
                      <span className="text-xl shrink-0">📦</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar for Quests - Monthly Badges widget matching Screenshot 3 */}
          <aside className="w-80 shrink-0 hidden lg:block space-y-6">
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-xl space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#8097a2]">
                  MONTHLY BADGES
                </span>
                <h3 className="font-extrabold text-base text-white">Earn your first badge!</h3>
                <p className="text-xs font-semibold text-[#8097a2] leading-relaxed">
                  Complete each month&apos;s challenge to earn exclusive badges
                </p>
              </div>

              {/* Gold Badge Illustration */}
              <div className="flex justify-center py-2">
                <div className="w-20 h-20 rounded-full bg-amber-400/20 border-4 border-amber-400 flex items-center justify-center text-4xl shadow-xl animate-pulse">
                  ⚡
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>

      {/* Quest Welcome Modal - matching Screenshot 2 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#58cc02] border-4 border-[#46a302] rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Bear Character Badge Illustration */}
            <div className="w-28 h-28 mx-auto rounded-full bg-[#46a302] border-4 border-white flex items-center justify-center text-5xl shadow-xl">
              🐻
            </div>

            <h2 className="text-xl font-black text-white leading-tight">
              Complete 20 quests this month to collect an exclusive badge!
            </h2>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-4 bg-[#182730] hover:bg-[#202f36] text-white font-black text-xs rounded-2xl uppercase tracking-wider border-b-4 border-[#131f24] active:border-b-0 active:translate-y-1 transition shadow-lg"
            >
              CONTINUE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
