"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { getUserStats, logoutUser, refillHearts } from "@/lib/api";
import Link from "next/link";

export default function SettingsPage() {
  const [stats, setStats] = useState<any>(null);
  const [soundEffects, setSoundEffects] = useState(true);
  const [animations, setAnimations] = useState(true);
  const [motivational, setMotivational] = useState(true);
  const [listening, setListening] = useState(true);
  const [darkMode, setDarkMode] = useState("SYSTEM DEFAULT");

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Main Preferences Settings Area - matching Screenshot 2 */}
          <div className="flex-1 space-y-8">
            <h1 className="text-2xl font-black text-white">Preferences</h1>

            {/* Section 1: Lesson Experience */}
            <div className="space-y-6">
              <h2 className="text-base font-extrabold text-white">Lesson experience</h2>

              <div className="space-y-4 pt-2 border-t border-[#37464f]">
                {/* Sound effects */}
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs font-extrabold text-white">Sound effects</span>
                  <button
                    onClick={() => setSoundEffects(!soundEffects)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                      soundEffects ? "bg-[#1cb0f6]" : "bg-[#37464f]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        soundEffects ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Animations */}
                <div className="flex items-center justify-between py-2 border-t border-[#37464f]">
                  <span className="text-xs font-extrabold text-white">Animations</span>
                  <button
                    onClick={() => setAnimations(!animations)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                      animations ? "bg-[#1cb0f6]" : "bg-[#37464f]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        animations ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Motivational messages */}
                <div className="flex items-center justify-between py-2 border-t border-[#37464f]">
                  <span className="text-xs font-extrabold text-white">Motivational messages</span>
                  <button
                    onClick={() => setMotivational(!motivational)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                      motivational ? "bg-[#1cb0f6]" : "bg-[#37464f]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        motivational ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Listening exercises */}
                <div className="flex items-center justify-between py-2 border-t border-[#37464f]">
                  <span className="text-xs font-extrabold text-white">Listening exercises</span>
                  <button
                    onClick={() => setListening(!listening)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                      listening ? "bg-[#1cb0f6]" : "bg-[#37464f]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        listening ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Section 2: Appearance */}
            <div className="space-y-4 pt-4">
              <h2 className="text-base font-extrabold text-white">Appearance</h2>

              <div className="space-y-2 pt-2 border-t border-[#37464f]">
                <label className="block text-xs font-extrabold text-white">Dark mode</label>
                <select
                  value={darkMode}
                  onChange={(e) => setDarkMode(e.target.value)}
                  className="w-full bg-[#182730] border-2 border-[#37464f] rounded-2xl p-3.5 text-xs font-extrabold text-white focus:outline-none focus:border-[#1cb0f6]"
                >
                  <option value="SYSTEM DEFAULT">SYSTEM DEFAULT</option>
                  <option value="ON">ON</option>
                  <option value="OFF">OFF</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Navigation Column - matching Screenshot 2 */}
          <aside className="w-80 shrink-0 hidden lg:block space-y-4">
            {/* Nav Card 1 */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-3xl space-y-3 font-extrabold text-xs">
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Account</div>
              <div className="p-2 bg-[#202f36] rounded-xl text-[#1cb0f6]">Preferences</div>
              <Link href="/profile" className="block p-2 hover:bg-[#202f36] rounded-xl text-white">Profile</Link>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Notifications</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Courses</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Score on LinkedIn</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Duolingo for Schools</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Social accounts</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-white">Privacy settings</div>
            </div>

            {/* Nav Card 2: Subscription */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-3xl space-y-2 font-extrabold text-xs">
              <div className="text-white">Subscription</div>
              <div className="p-2 hover:bg-[#202f36] rounded-xl cursor-pointer text-[#8097a2] hover:text-white">
                Choose a plan
              </div>
            </div>

            {/* Nav Card 3: Support */}
            <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-3xl space-y-2 font-extrabold text-xs">
              <div className="text-white">Support</div>
              <Link href="/help" className="block p-2 hover:bg-[#202f36] rounded-xl text-[#8097a2] hover:text-white">
                Help Center
              </Link>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full py-3.5 bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-xs rounded-2xl uppercase tracking-wider hover:bg-red-950/40 hover:text-red-400 hover:border-red-500/40 transition"
            >
              LOG OUT
            </button>
          </aside>
        </main>
      </div>
    </div>
  );
}
