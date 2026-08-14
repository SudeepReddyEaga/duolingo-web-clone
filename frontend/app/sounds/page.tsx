"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import RightSidebar from "@/components/RightSidebar";
import { getUserStats, refillHearts } from "@/lib/api";
import { ChevronRight } from "lucide-react";

export default function SoundsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getUserStats().then(setStats).catch(() => null);
  }, []);

  const vowels = [
    { sound: "ɑ", word: "hat" },
    { sound: "æ", word: "cat" },
    { sound: "ʌ", word: "but" },
    { sound: "ɛ", word: "bed" },
    { sound: "eɪ", word: "say" },
    { sound: "ɜː", word: "bird" },
    { sound: "ɪ", word: "ship" },
    { sound: "iː", word: "sheep" },
    { sound: "ə", word: "about" },
    { sound: "oʊ", word: "boat" },
    { sound: "ʊ", word: "foot" },
    { sound: "uː", word: "food" },
    { sound: "aʊ", word: "cow" },
    { sound: "aɪ", word: "time" },
    { sound: "ɔɪ", word: "boy" },
  ];

  const consonants = [
    { sound: "b", word: "book" },
    { sound: "tʃ", word: "chin" },
    { sound: "d", word: "day" },
    { sound: "f", word: "fish" },
    { sound: "g", word: "go" },
    { sound: "h", word: "home" },
    { sound: "dʒ", word: "job" },
    { sound: "k", word: "key" },
    { sound: "l", word: "lion" },
    { sound: "m", word: "moon" },
    { sound: "n", word: "nose" },
    { sound: "ŋ", word: "sing" },
    { sound: "p", word: "pig" },
    { sound: "r", word: "red" },
    { sound: "s", word: "see" },
    { sound: "ʒ", word: "measure" },
    { sound: "ʃ", word: "shoe" },
    { sound: "t", word: "time" },
    { sound: "ð", word: "then" },
    { sound: "θ", word: "think" },
    { sound: "v", word: "very" },
    { sound: "w", word: "water" },
    { sound: "j", word: "you" },
    { sound: "z", word: "zoo" },
  ];

  const playSound = (word: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.rate = 0.8;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefillHearts={refillHearts} />

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Main Content Area - matching Screenshot 4 */}
          <div className="flex-1 space-y-8">
            {/* Header Title Section */}
            <div className="text-center space-y-3 py-4">
              <h1 className="text-2xl font-black text-white">Let&apos;s learn English sounds!</h1>
              <p className="text-xs font-semibold text-[#8097a2]">
                Train your ear and learn to pronounce English sounds
              </p>
              <button
                onClick={() => playSound("Let's learn English sounds")}
                className="px-8 py-3 bg-[#1cb0f6] hover:bg-[#1899d6] text-white font-black text-xs rounded-2xl uppercase tracking-wider border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition shadow-lg"
              >
                START +10 XP
              </button>
            </div>

            {/* Vowels Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 h-0.5 bg-[#37464f]" />
                <span className="font-extrabold text-xs text-[#8097a2] uppercase tracking-wider">Vowels</span>
                <div className="flex-1 h-0.5 bg-[#37464f]" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {vowels.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => playSound(item.word)}
                    className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl hover:bg-[#202f36] hover:border-[#1cb0f6] transition text-center space-y-1 shadow-md group"
                  >
                    <div className="text-lg font-black text-white group-hover:scale-110 transition-transform">
                      {item.sound}
                    </div>
                    <div className="text-xs font-bold text-[#8097a2]">{item.word}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Consonants Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 h-0.5 bg-[#37464f]" />
                <span className="font-extrabold text-xs text-[#8097a2] uppercase tracking-wider">Consonants</span>
                <div className="flex-1 h-0.5 bg-[#37464f]" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {consonants.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => playSound(item.word)}
                    className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl hover:bg-[#202f36] hover:border-[#1cb0f6] transition text-center space-y-1 shadow-md group"
                  >
                    <div className="text-lg font-black text-white group-hover:scale-110 transition-transform">
                      {item.sound}
                    </div>
                    <div className="text-xs font-bold text-[#8097a2]">{item.word}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar for Sounds - matching Screenshot 4 */}
          <div className="space-y-6 hidden lg:block w-80 shrink-0">
            <RightSidebar />

            {/* Discover More Card - matching Screenshot 4 */}
            <div className="bg-white text-black p-5 rounded-3xl shadow-xl space-y-3">
              <h3 className="font-black text-sm text-gray-800">Discover more</h3>

              <div className="divide-y divide-gray-100 text-xs font-bold text-gray-700">
                <div className="py-2.5 flex items-center justify-between hover:text-[#1cb0f6] cursor-pointer">
                  <span>Educational software</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="py-2.5 flex items-center justify-between hover:text-[#1cb0f6] cursor-pointer">
                  <span>Mobile learning apps</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="py-2.5 flex items-center justify-between hover:text-[#1cb0f6] cursor-pointer">
                  <span>Language learning res...</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>

              <button className="w-full text-center text-xs font-black text-[#1cb0f6] hover:underline uppercase tracking-wider pt-2">
                REMOVE ADS
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
