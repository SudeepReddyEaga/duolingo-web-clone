"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import RightSidebar from "@/components/RightSidebar";
import { getUserStats, refillHearts } from "@/lib/api";
import { Heart, Infinity, Snowflake, Sparkles } from "lucide-react";

export default function ShopPage() {
  const [stats, setStats] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadStats = async () => {
    try {
      const data = await getUserStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleRefill = async () => {
    setLoading(true);
    try {
      const res = await refillHearts();
      setMessage(res.message || "Hearts refilled!");
      loadStats();
    } catch (err: any) {
      setMessage(err.message || "Could not refill hearts");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={handleRefill} />

        {message && (
          <div className="bg-[#1cb0f6] text-white font-extrabold text-center py-2 px-4 shadow-md animate-bounce">
            {message}
          </div>
        )}

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Main Shop Content Area - matching Screenshot 1 */}
          <div className="flex-1 space-y-8">
            {/* Top Super Trial Banner Card - matching Screenshot 1 */}
            <div className="bg-gradient-to-r from-[#182730] via-[#0d2a45] to-[#2b1055] border-2 border-[#37464f] p-6 rounded-3xl shadow-2xl relative overflow-hidden flex items-center justify-between">
              <div className="space-y-4 max-w-md z-10">
                <div className="flex items-center gap-2">
                  <span className="text-4xl animate-bounce">🌌</span>
                  <h2 className="text-xl font-black text-white leading-tight">
                    Start a 1 week free trial to enjoy exclusive Super benefits
                  </h2>
                </div>
                <button
                  onClick={handleRefill}
                  className="px-6 py-3 bg-white hover:bg-gray-100 text-black font-black text-xs rounded-2xl uppercase tracking-wider shadow-lg active:translate-y-0.5 transition"
                >
                  START MY FREE 7 DAYS
                </button>
              </div>

              {/* Cosmic Super Duo Mascot - matching Screenshot 1 */}
              <div className="w-32 h-32 relative hidden sm:block">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
                  <path d="M20 50 C20 20, 80 20, 80 50 C80 80, 20 80, 20 50 Z" fill="url(#superGlowShop)" />
                  <defs>
                    <linearGradient id="superGlowShop" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00f2fe" />
                      <stop offset="100%" stopColor="#4facfe" />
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

            {/* Section 1: Hearts - matching Screenshot 1 */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-white">Hearts</h2>

              <div className="space-y-4">
                {/* Refill Hearts */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#ff4b4b]/20 border-2 border-[#ff4b4b] flex items-center justify-center text-[#ff4b4b] shrink-0">
                      <Heart className="w-8 h-8 fill-[#ff4b4b]" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-white">Refill Hearts</h3>
                      <p className="text-xs font-semibold text-[#8097a2] max-w-sm">
                        Get full hearts so you can worry less about making mistakes in a lesson
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleRefill}
                    disabled={loading || (stats && stats.hearts >= 5)}
                    className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider border-2 transition shrink-0 ${
                      stats && stats.hearts >= 5
                        ? "bg-[#202f36] border-[#37464f] text-[#8097a2] cursor-not-allowed"
                        : "bg-[#1cb0f6] hover:bg-[#1899d6] text-white border-[#1899d6] active:translate-y-0.5"
                    }`}
                  >
                    {stats && stats.hearts >= 5 ? "FULL" : "REFILL"}
                  </button>
                </div>

                {/* Unlimited Hearts */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#00f2fe]/20 border-2 border-[#00f2fe] flex items-center justify-center text-[#00f2fe] shrink-0">
                      <Infinity className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-white">Unlimited Hearts</h3>
                      <p className="text-xs font-semibold text-[#8097a2] max-w-sm">
                        Never run out of hearts with Super!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleRefill}
                    className="px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider border-2 border-[#ce82ff] text-[#ce82ff] hover:bg-[#ce82ff]/10 active:translate-y-0.5 transition shrink-0"
                  >
                    FREE TRIAL
                  </button>
                </div>
              </div>
            </div>

            {/* Section 2: Power-Ups - matching Screenshot 1 */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-white">Power-Ups</h2>

              <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-lg flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#1cb0f6]/20 border-2 border-[#1cb0f6] flex items-center justify-center text-3xl shrink-0">
                    🧊
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-base text-white">Streak Freeze</h3>
                      <span className="px-2 py-0.5 bg-[#58cc02]/20 border border-[#58cc02]/40 text-[#58cc02] font-black text-[10px] rounded uppercase">
                        2 / 2 EQUIPPED
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2] max-w-sm leading-relaxed">
                      Streak Freeze allows your streak to remain in place for one full day of inactivity.
                    </p>
                  </div>
                </div>

                <button
                  disabled
                  className="px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider bg-[#202f36] border-2 border-[#37464f] text-[#8097a2] cursor-not-allowed shrink-0"
                >
                  EQUIPPED
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - matching Screenshot 1 */}
          <RightSidebar onRefillHearts={handleRefill} />
        </main>
      </div>
    </div>
  );
}
