"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getMe, logoutUser } from "@/lib/api";
import AuthModal from "@/components/AuthModal";
import { 
  Globe, 
  Settings, 
  HelpCircle, 
  LogOut, 
  LogIn,
  MoreHorizontal
} from "lucide-react";

const SCRIPT_SYMBOLS: Record<string, string> = {
  hi: "क",
  te: "క",
  ja: "あ",
  ko: "ㄱ",
  en: "Aa",
  es: "ñ",
  fr: "É",
  de: "Ä",
  it: "À",
  ru: "Д",
  zh: "字",
  chess: "♟️",
  math: "∑",
  uk: "І",
  sv: "Å",
  pl: "Ę",
  el: "Ω",
  vi: "Ơ",
  ga: "Á",
  he: "א",
  ar: "ض",
  pt: "Ç",
  tr: "Ğ",
  nl: "IJ",
};

export default function Sidebar({ selectedLanguage }: { selectedLanguage?: string }) {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [activeLang, setActiveLang] = useState(selectedLanguage || "es");

  useEffect(() => {
    if (selectedLanguage) {
      setActiveLang(selectedLanguage);
    } else if (typeof window !== "undefined") {
      const saved = localStorage.getItem("selectedLanguage");
      if (saved) setActiveLang(saved);
    }
  }, [selectedLanguage]);

  const fetchUser = async () => {
    try {
      const u = await getMe();
      setCurrentUser(u);
    } catch {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
    window.location.reload();
  };

  const letterSymbol = SCRIPT_SYMBOLS[activeLang] || "क";

  const navItems = [
    { name: "LEARN", href: "/", icon: "🏠", color: "text-[#1cb0f6]" },
    { name: "LETTERS", href: "/sounds", icon: letterSymbol, color: "text-[#8097a2]" },
    { name: "PRACTICE", href: "/practice", icon: "🏋️‍♂️", color: "text-[#8097a2]" },
    { name: "LEADERBOARDS", href: "/leaderboard", icon: "🛡️", color: "text-[#8097a2]" },
    { name: "QUESTS", href: "/quests", icon: "🎁", color: "text-[#8097a2]" },
    { name: "SHOP", href: "/shop", icon: "🏪", color: "text-[#8097a2]" },
    { name: "PROFILE", href: "/profile", icon: "👤", color: "text-[#8097a2]" },
  ];

  return (
    <>
      <aside className="w-64 bg-[#131f24] border-r-2 border-[#37464f] p-4 flex flex-col justify-between hidden md:flex fixed top-0 bottom-0 left-0 z-40 text-[#8097a2]">
        <div className="space-y-6">
          {/* Duolingo Brand Header */}
          <Link href="/" className="block px-3 py-2 text-[#58cc02] font-black text-4xl tracking-tight hover:opacity-90 transition">
            duolingo
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1 font-black text-sm tracking-wider relative">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition border-2 ${
                    isActive
                      ? "bg-[#182730] border-[#1cb0f6] text-[#1cb0f6] shadow-sm"
                      : "border-transparent hover:bg-[#182730] text-[#8097a2] hover:text-white"
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-black text-sm tracking-wider">{item.name}</span>
                </Link>
              );
            })}

            {/* MORE Button & Popover Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition border-2 ${
                  showMoreMenu
                    ? "bg-[#182730] border-[#1cb0f6] text-[#1cb0f6]"
                    : "border-transparent hover:bg-[#182730] text-[#8097a2] hover:text-white"
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-[#ce82ff] flex items-center justify-center text-white text-xs font-bold">
                  •••
                </span>
                <span className="font-extrabold text-xs tracking-wider">MORE</span>
              </button>

              {/* Popover Menu - matching Image 1 */}
              {showMoreMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowMoreMenu(false)} />
                  <div className="absolute left-[105%] bottom-0 w-64 bg-[#182730] border-2 border-[#37464f] rounded-2xl shadow-2xl p-3 z-50 space-y-2 animate-in fade-in zoom-in-95 duration-150">
                    <a
                      href="https://englishtest.duolingo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#202f36] text-white font-extrabold text-xs tracking-wider uppercase transition"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#58cc02] flex items-center justify-center text-white text-xs font-black">
                        🦉
                      </span>
                      <span>DUOLINGO ENGLISH TEST</span>
                    </a>

                    <a
                      href="https://schools.duolingo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#202f36] text-white font-extrabold text-xs tracking-wider uppercase transition"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#1cb0f6] flex items-center justify-center text-white text-xs">
                        🌐
                      </span>
                      <span>SCHOOLS</span>
                    </a>

                    <div className="h-0.5 bg-[#37464f] my-1" />

                    <Link
                      href="/settings"
                      onClick={() => setShowMoreMenu(false)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#202f36] text-[#8097a2] hover:text-white font-extrabold text-xs tracking-wider uppercase transition"
                    >
                      <Settings className="w-5 h-5 text-[#8097a2]" />
                      <span>SETTINGS</span>
                    </Link>

                    <Link
                      href="/help"
                      onClick={() => setShowMoreMenu(false)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#202f36] text-[#8097a2] hover:text-white font-extrabold text-xs tracking-wider uppercase transition"
                    >
                      <HelpCircle className="w-5 h-5 text-[#8097a2]" />
                      <span>HELP</span>
                    </Link>

                    {currentUser && (
                      <button
                        onClick={() => {
                          setShowMoreMenu(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#202f36] text-red-400 font-extrabold text-xs tracking-wider uppercase transition"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>LOG OUT ({currentUser.username})</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </nav>
        </div>

        {/* Bottom Section: Chess Promo - matching Image 1 */}
        <div className="pt-3 border-t-2 border-[#37464f]">
          <div className="bg-[#182730] border-2 border-[#37464f] rounded-2xl p-4 space-y-2 text-center shadow-lg">
            <div className="flex justify-center text-4xl py-1">
              ♟️
            </div>
            <h4 className="font-extrabold text-sm text-white">Want to learn chess?</h4>
            <p className="text-xs font-semibold text-[#8097a2]">Duolingo makes it easy!</p>
            <button className="w-full py-2 bg-[#202f36] hover:bg-[#283b44] text-[#1cb0f6] font-extrabold text-xs rounded-xl border-b-2 border-[#37464f] uppercase tracking-wider transition">
              TRY CHESS
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#131f24] border-t-2 border-[#37464f] p-2 flex justify-around items-center z-40">
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`p-2 rounded-xl flex flex-col items-center text-xl ${
                isActive ? "scale-110" : "opacity-70"
              }`}
            >
              <span>{item.icon}</span>
            </Link>
          );
        })}
      </div>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            fetchUser();
            window.location.reload();
          }}
        />
      )}
    </>
  );
}
