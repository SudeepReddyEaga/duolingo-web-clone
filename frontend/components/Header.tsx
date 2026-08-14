"use client";

import { useState, useEffect } from "react";
import { Flame, Gem, Heart, ChevronDown, User as UserIcon, Plus, Check } from "lucide-react";
import Link from "next/link";
import AuthModal from "@/components/AuthModal";
import AddCourseModal, { ALL_COURSES } from "@/components/AddCourseModal";
import FlagIcon from "@/components/FlagIcon";
import HexagonGem from "@/components/HexagonGem";

interface HeaderProps {
  stats?: {
    username?: string;
    display_name?: string;
    streak: number;
    gems: number;
    hearts: number;
    total_xp: number;
  };
  selectedLanguage?: string;
  onSelectLanguage?: (lang: string) => void;
  onRefillHearts?: () => void;
}

export default function Header({
  stats,
  selectedLanguage = "es",
  onSelectLanguage,
  onRefillHearts,
}: HeaderProps) {
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>(["hi", "en", "es"]);

  // Load enrolled courses from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("enrolledCourses");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEnrolledCourses(parsed);
          }
        } catch {}
      }
    }
  }, []);

  const saveEnrolledCourses = (courses: string[]) => {
    setEnrolledCourses(courses);
    if (typeof window !== "undefined") {
      localStorage.setItem("enrolledCourses", JSON.stringify(courses));
    }
  };

  const handleAddCourse = (code: string) => {
    if (!enrolledCourses.includes(code)) {
      const updated = [...enrolledCourses, code];
      saveEnrolledCourses(updated);
    }
    onSelectLanguage?.(code);
  };

  const currentCourse = ALL_COURSES.find((l) => l.code === selectedLanguage) || ALL_COURSES[0];
  const streak = stats?.streak ?? 1;
  const gems = stats?.gems ?? 505;
  const hearts = stats?.hearts ?? 5;
  const totalXp = stats?.total_xp ?? 60;
  const username = stats?.username;

  return (
    <>
      <header className="sticky top-0 bg-[#131f24] z-30 py-4">
        <div className="max-w-5xl w-full mx-auto px-6 flex items-center justify-end">
          {/* Right Stats Counter Bar & Course Selector - aligned with right panel */}
          <div className="flex items-center gap-7 font-black text-base">
          {/* Country Flag Selector Dropdown (Near Streak Symbol) - matching screenshot */}
          <div className="relative flex items-center gap-2">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex items-center gap-2.5 px-4 py-2 rounded-2xl border-2 border-[#37464f] bg-[#182730] hover:bg-[#202f36] cursor-pointer font-black text-white text-sm tracking-wider transition shadow-md"
            >
              <FlagIcon code={currentCourse.code} size="md" />
              <span className="text-sm font-black text-[#8097a2] ml-1">{totalXp}</span>
            </button>

            {/* MY COURSES Popover - matching screenshot */}
            {showLangDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowLangDropdown(false)} />
                <div className="absolute top-14 right-0 w-72 bg-[#182730] rounded-2xl border-2 border-[#37464f] shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-3">
                  {/* Top Arrow Notch */}
                  <div className="absolute -top-2 right-8 w-4 h-4 bg-[#182730] border-t-2 border-l-2 border-[#37464f] rotate-45" />

                  <div className="text-xs font-black text-[#8097a2] uppercase tracking-wider px-2 py-1 relative z-10">
                    MY COURSES
                  </div>

                  {/* Enrolled Courses List */}
                  <div className="space-y-1.5 relative z-10">
                    {enrolledCourses.map((code) => {
                      const course = ALL_COURSES.find((c) => c.code === code);
                      if (!course) return null;
                      const isActive = code === selectedLanguage;
                      return (
                        <button
                          key={code}
                          onClick={() => {
                            onSelectLanguage?.(code);
                            setShowLangDropdown(false);
                          }}
                          className={`w-full p-3 rounded-xl flex items-center justify-between transition ${
                            isActive
                              ? "bg-[#202f36] text-[#1cb0f6] border border-[#1cb0f6]/40"
                              : "hover:bg-[#202f36] text-white"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <FlagIcon code={course.code} size="md" />
                            <span className={`font-black text-sm ${isActive ? "text-[#1cb0f6]" : "text-white"}`}>
                              {course.title}
                            </span>
                          </div>
                          {isActive && <Check className="w-5 h-5 text-[#1cb0f6]" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="h-0.5 bg-[#37464f] my-1 relative z-10" />

                  {/* Add a New Course Button - matching screenshot */}
                  <button
                    onClick={() => {
                      setShowLangDropdown(false);
                      setShowAddCourseModal(true);
                    }}
                    className="w-full p-3 rounded-xl hover:bg-[#202f36] text-[#8097a2] hover:text-white font-black text-sm flex items-center gap-3 transition uppercase tracking-wider relative z-10 border border-[#37464f]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#202f36] border border-[#37464f] flex items-center justify-center text-white font-black text-lg">
                      +
                    </div>
                    <span className="font-black text-sm">Add a new course</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Streak */}
          <div className="flex items-center gap-2.5 text-amber-500 hover:text-white transition cursor-pointer" title="Day Streak">
            <Flame className="w-7 h-7 fill-amber-500 text-amber-500 animate-pulse" />
            <span className="text-base">{streak}</span>
          </div>

          {/* Gems */}
          <div className="flex items-center gap-2.5 text-[#1cb0f6] transition cursor-pointer" title="Gems">
            <HexagonGem className="w-7 h-7" />
            <span className="text-base">{gems}</span>
          </div>

          {/* Hearts */}
          <div 
            onClick={onRefillHearts}
            className="flex items-center gap-2.5 text-[#ff4b4b] hover:opacity-80 transition cursor-pointer" 
            title="Hearts (Click to refill)"
          >
            <Heart className="w-7 h-7 fill-[#ff4b4b]" />
            <span className="text-base">{hearts}</span>
          </div>
        </div>
      </div>
    </header>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            window.location.reload();
          }}
        />
      )}

      {showAddCourseModal && (
        <AddCourseModal
          onClose={() => setShowAddCourseModal(false)}
          onSelectCourse={handleAddCourse}
        />
      )}
    </>
  );
}
