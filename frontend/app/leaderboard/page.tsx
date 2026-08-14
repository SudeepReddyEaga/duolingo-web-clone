"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { getLeaderboard, getUserStats, refillHearts } from "@/lib/api";
import { Shield, Flame } from "lucide-react";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const [lbData, sData] = await Promise.all([
          getLeaderboard(),
          getUserStats().catch(() => null),
        ]);
        setLeaderboard(lbData || []);
        setStats(sData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <span className="text-2xl">🥇</span>;
    if (rank === 2) return <span className="text-2xl">🥈</span>;
    if (rank === 3) return <span className="text-2xl">🥉</span>;
    return <span className="font-extrabold text-[#8097a2] w-6 text-center">{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-3xl w-full mx-auto p-6 space-y-6 mb-20 md:mb-6">
          {/* Banner */}
          <div className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white p-6 rounded-3xl shadow-xl border-b-4 border-amber-700 flex items-center gap-6">
            <div className="text-5xl">🏆</div>
            <div>
              <h1 className="text-2xl font-black">Bronze League</h1>
              <p className="text-xs font-bold text-amber-100 mt-1">
                Top learners advance to the Silver League next week!
              </p>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="bg-[#182730] rounded-3xl border-2 border-[#37464f] overflow-hidden shadow-xl">
            {loading ? (
              <div className="p-12 text-center text-[#8097a2] font-extrabold">
                Loading Leaderboard...
              </div>
            ) : (
              <div className="divide-y-2 divide-[#37464f]">
                {leaderboard.map((user) => {
                  const isCurrentUser = stats && user.id === stats.id;
                  return (
                    <div
                      key={user.id}
                      className={`p-4 flex items-center justify-between transition ${
                        isCurrentUser ? "bg-[#202f36] font-bold text-[#1cb0f6]" : "hover:bg-[#202f36] text-white"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {getRankBadge(user.rank)}
                        <div className="w-10 h-10 rounded-full bg-[#58cc02]/20 flex items-center justify-center font-black text-[#58cc02] text-lg border-2 border-[#58cc02]">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-extrabold text-sm text-white flex items-center gap-2">
                            {user.display_name}
                            {isCurrentUser && (
                              <span className="text-[10px] bg-[#1cb0f6] text-white px-2 py-0.5 rounded-full uppercase">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#8097a2] flex items-center gap-1 font-semibold">
                            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            <span>{user.streak} day streak</span>
                          </div>
                        </div>
                      </div>

                      <div className="font-black text-sm text-white">
                        {user.total_xp} <span className="text-xs text-[#8097a2] font-bold">XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
