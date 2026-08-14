"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import { getUserStats, logoutUser, refillHearts } from "@/lib/api";
import { Flame, Trophy, Zap, Shield, Search, Mail, Edit2, LogOut, LogIn } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const [stats, setStats] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"following" | "followers">("following");
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    window.location.href = "/";
  };

  const totalXp = stats?.total_xp ?? 0;
  const streak = stats?.streak ?? 0;
  const username = stats?.username ? `@${stats.username}` : "@learner";
  const displayName = stats?.display_name || stats?.username || "Learner Profile";
  const joinedDate = stats?.joined_date || "Joined Recently";

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Left / Main Profile Column - matching Screenshot 1 */}
          <div className="flex-1 space-y-8">
            {/* Profile Header Box */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-6 rounded-3xl space-y-6 shadow-xl relative">
              {/* Avatar Frame with Plus Pencil Badge */}
              <div className="flex justify-between items-start">
                <div className="w-24 h-24 rounded-3xl bg-[#131f24] border-2 border-dashed border-[#1cb0f6] flex items-center justify-center text-4xl relative">
                  👤
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#131f24] border-2 border-[#37464f] flex items-center justify-center text-xs text-[#8097a2] cursor-pointer hover:text-white">
                    <Edit2 className="w-3 h-3" />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {stats ? (
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-extrabold text-xs rounded-2xl uppercase tracking-wider transition"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>LOG OUT</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowAuthModal(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-[#58cc02] hover:bg-[#46a302] text-white font-extrabold text-xs rounded-2xl uppercase tracking-wider transition shadow-md"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>LOG IN</span>
                    </button>
                  )}
                  <div className="text-2xl">🇺🇸</div>
                </div>
              </div>

              {/* User Details */}
              <div className="space-y-1">
                <h1 className="text-2xl font-black text-white">{displayName}</h1>
                <p className="text-xs font-semibold text-[#8097a2]">{username}</p>
                <p className="text-xs font-semibold text-[#8097a2]">{joinedDate}</p>
                <div className="flex items-center gap-4 text-xs font-extrabold text-[#1cb0f6] pt-1">
                  <span className="hover:underline cursor-pointer">0 Following</span>
                  <span className="hover:underline cursor-pointer">0 Followers</span>
                </div>
              </div>
            </div>

            {/* LinkedIn Banner Card - matching Screenshot 1 */}
            <div className="bg-gradient-to-r from-[#0099e5] to-[#1cb0f6] p-5 rounded-3xl shadow-xl flex items-center justify-between gap-4 text-white relative overflow-hidden">
              <div className="space-y-3 z-10">
                <h3 className="font-black text-base max-w-xs">
                  Add your Duolingo Score to LinkedIn!
                </h3>
                <button
                  onClick={() => window.open("https://linkedin.com", "_blank")}
                  className="px-6 py-2.5 bg-white text-[#0099e5] font-black text-xs rounded-2xl uppercase tracking-wider shadow-md hover:bg-gray-100 transition"
                >
                  GET STARTED
                </button>
              </div>

              {/* LinkedIn Duo Mascot Graphic */}
              <div className="flex items-center gap-2 text-3xl font-black shrink-0">
                <span className="text-blue-900 bg-white rounded px-1.5 py-0.5 text-xl font-bold">in</span>
                <span>🦉</span>
              </div>
            </div>

            {/* Statistics Section - matching Screenshot 1 */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-white">Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                {/* Stat 1: Day Streak */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl flex items-center gap-4 shadow-md">
                  <Flame className="w-7 h-7 text-amber-500 fill-amber-500 shrink-0" />
                  <div>
                    <div className="text-lg font-black text-white">{streak}</div>
                    <div className="text-xs font-semibold text-[#8097a2]">Day streak</div>
                  </div>
                </div>

                {/* Stat 2: Total XP */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl flex items-center gap-4 shadow-md">
                  <Zap className="w-7 h-7 text-amber-400 fill-amber-400 shrink-0" />
                  <div>
                    <div className="text-lg font-black text-white">{totalXp}</div>
                    <div className="text-xs font-semibold text-[#8097a2]">Total XP</div>
                  </div>
                </div>

                {/* Stat 3: Current League */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl flex items-center gap-4 shadow-md">
                  <Shield className="w-7 h-7 text-[#8097a2] shrink-0" />
                  <div>
                    <div className="text-lg font-black text-white">None</div>
                    <div className="text-xs font-semibold text-[#8097a2]">Current league</div>
                  </div>
                </div>

                {/* Stat 4: Top 3 Finishes */}
                <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl flex items-center gap-4 shadow-md">
                  <Trophy className="w-7 h-7 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-lg font-black text-white">0</div>
                    <div className="text-xs font-semibold text-[#8097a2]">Top 3 finishes</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements Section - matching Screenshot 1 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white">Achievements</h2>
                <span className="text-xs font-black text-[#1cb0f6] hover:underline cursor-pointer uppercase tracking-wider">
                  VIEW ALL
                </span>
              </div>

              <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl p-5 space-y-4 shadow-xl">
                {/* Achievement 1: Wildfire */}
                <div className="flex items-center gap-4 py-2">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500 flex flex-col items-center justify-center text-white shrink-0 shadow-md">
                    <Flame className="w-6 h-6 fill-white" />
                    <span className="text-[8px] font-black uppercase">LEVEL 1</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-extrabold text-sm text-white">Wildfire</h3>
                      <span className="text-xs font-bold text-[#8097a2]">{streak}/3</span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">Reach a 3 day streak</p>
                    <div className="h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min(100, (streak / 3) * 100)}%` }} />
                    </div>
                  </div>
                </div>

                {/* Achievement 2: Sage */}
                <div className="flex items-center gap-4 py-2 border-t border-[#37464f]">
                  <div className="w-14 h-14 rounded-2xl bg-[#1cb0f6] flex flex-col items-center justify-center text-white shrink-0 shadow-md">
                    <span className="text-xl">🧙‍♂️</span>
                    <span className="text-[8px] font-black uppercase">LEVEL 1</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-extrabold text-sm text-white">Sage</h3>
                      <span className="text-xs font-bold text-[#8097a2]">{totalXp}/100</span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">Earn 100 XP</p>
                    <div className="h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min(100, (totalXp / 100) * 100)}%` }} />
                    </div>
                  </div>
                </div>

                {/* Achievement 3: Champion */}
                <div className="flex items-center gap-4 py-2 border-t border-[#37464f]">
                  <div className="w-14 h-14 rounded-2xl bg-purple-500 flex flex-col items-center justify-center text-white shrink-0 shadow-md">
                    <span className="text-xl">⚡</span>
                    <span className="text-[8px] font-black uppercase">LEVEL 1</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-extrabold text-sm text-white">Champion</h3>
                      <span className="text-xs font-bold text-[#8097a2]">0/1</span>
                    </div>
                    <p className="text-xs font-semibold text-[#8097a2]">Unlock Leaderboards by completing 10 lessons</p>
                    <div className="h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
                      <div className="h-full bg-amber-400 w-0 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar for Profile - matching Screenshot 1 */}
          <aside className="w-80 shrink-0 hidden lg:block space-y-6">
            {/* Friends / Social Card */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-xl space-y-4">
              <div className="flex border-b border-[#37464f] text-xs font-black">
                <button
                  onClick={() => setActiveTab("following")}
                  className={`pb-3 flex-1 text-center transition border-b-2 uppercase tracking-wider ${
                    activeTab === "following"
                      ? "border-[#1cb0f6] text-[#1cb0f6]"
                      : "border-transparent text-[#8097a2] hover:text-white"
                  }`}
                >
                  FOLLOWING
                </button>
                <button
                  onClick={() => setActiveTab("followers")}
                  className={`pb-3 flex-1 text-center transition border-b-2 uppercase tracking-wider ${
                    activeTab === "followers"
                      ? "border-[#1cb0f6] text-[#1cb0f6]"
                      : "border-transparent text-[#8097a2] hover:text-white"
                  }`}
                >
                  FOLLOWERS
                </button>
              </div>

              <div className="text-center py-4 space-y-3">
                <div className="text-5xl py-1">👥</div>
                <p className="text-xs font-semibold text-[#8097a2] leading-relaxed px-2">
                  Learning is more fun and effective when you connect with others.
                </p>
              </div>
            </div>

            {/* Add Friends Actions */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-5 rounded-3xl shadow-xl space-y-3">
              <h3 className="font-extrabold text-sm text-white">Add friends</h3>

              <div className="space-y-2 text-xs font-extrabold">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#202f36] border border-[#37464f] hover:border-[#1cb0f6] cursor-pointer transition">
                  <div className="flex items-center gap-3">
                    <Search className="w-4 h-4 text-[#1cb0f6]" />
                    <span className="text-white">Find friends</span>
                  </div>
                  <span className="text-[#8097a2]">&gt;</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#202f36] border border-[#37464f] hover:border-[#1cb0f6] cursor-pointer transition">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#58cc02]" />
                    <span className="text-white">Invite friends</span>
                  </div>
                  <span className="text-[#8097a2]">&gt;</span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] font-black text-[#8097a2] uppercase tracking-wider text-center">
              <span>ABOUT</span>
              <span>BLOG</span>
              <span>STORE</span>
              <span>EFFICACY</span>
              <span>CAREERS</span>
              <span>INVESTORS</span>
              <span>TERMS</span>
              <span>PRIVACY</span>
            </div>
          </aside>
        </main>
      </div>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            getUserStats().then(setStats).catch(() => null);
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
