"use client";

import { useState } from "react";
import AuthModal from "@/components/AuthModal";
import { ArrowLeft, ChevronDown } from "lucide-react";

interface WelcomeLandingProps {
  onLoginSuccess: () => void;
}

export default function WelcomeLanding({ onLoginSuccess }: WelcomeLandingProps) {
  const [step, setStep] = useState<"welcome" | "get_started">("welcome");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>("es");

  const courses = [
    { code: "es", title: "Spanish", flag: "🇪🇸", learners: "42M learners" },
    { code: "en", title: "English", flag: "🇬🇧", learners: "30M learners" },
    { code: "fr", title: "French", flag: "🇫🇷", learners: "23M learners" },
    { code: "chess", title: "Chess", flag: "♟️", learners: "21M learners" },
    { code: "ja", title: "Japanese", flag: "🇯🇵", learners: "18M learners" },
    { code: "de", title: "German", flag: "🇩🇪", learners: "16M learners" },
    { code: "math", title: "Math", flag: "📐", learners: "14M learners" },
    { code: "hi", title: "Hindi", flag: "🇮🇳", learners: "14M learners" },
    { code: "ko", title: "Korean", flag: "🇰🇷", learners: "12M learners" },
    { code: "it", title: "Italian", flag: "🇮🇹", learners: "10M learners" },
  ];

  const handleSelectCourse = (code: string) => {
    setSelectedCourse(code);
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedLanguage", code);
    }
  };

  const handleContinueCourse = () => {
    // Show auth modal or enter course
    setShowAuthModal(true);
  };

  if (step === "get_started") {
    return (
      <div className="min-h-screen bg-[#131f24] text-white flex flex-col justify-between">
        {/* Top Progress Bar - matching Screenshot 3 */}
        <header className="p-6 flex items-center gap-4 max-w-4xl w-full mx-auto">
          <button
            onClick={() => setStep("welcome")}
            className="text-[#8097a2] hover:text-white p-2 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 h-3 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
            <div className="h-full bg-[#58cc02] w-1/4 rounded-full" />
          </div>
        </header>

        {/* Center Content - matching Screenshot 3 */}
        <main className="max-w-3xl w-full mx-auto px-6 py-4 space-y-8 flex-1">
          {/* Duo Owl Mascot with Speech Bubble */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#58cc02] border-2 border-[#46a302] flex items-center justify-center text-3xl shadow-lg shrink-0">
              🦉
            </div>
            <div className="bg-[#182730] border-2 border-[#37464f] p-4 rounded-2xl relative shadow-md">
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#182730] border-l-2 border-b-2 border-[#37464f] rotate-45" />
              <p className="font-extrabold text-sm text-white">What would you like to learn?</p>
            </div>
          </div>

          {/* Courses Grid - matching Screenshot 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.map((course) => {
              const isSelected = selectedCourse === course.code;
              return (
                <button
                  key={course.code}
                  onClick={() => handleSelectCourse(course.code)}
                  className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition text-left shadow-md ${
                    isSelected
                      ? "bg-[#182730] border-[#1cb0f6] text-[#1cb0f6]"
                      : "bg-[#182730] border-[#37464f] hover:border-[#1cb0f6] text-white"
                  }`}
                >
                  <span className="text-3xl shrink-0">{course.flag}</span>
                  <div>
                    <div className="font-black text-sm text-white">{course.title}</div>
                    <div className="text-xs font-semibold text-[#8097a2]">{course.learners}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </main>

        {/* Bottom Bar with CONTINUE button - matching Screenshot 3 */}
        <footer className="p-6 border-t border-[#37464f] bg-[#131f24]">
          <div className="max-w-3xl w-full mx-auto flex justify-end">
            <button
              onClick={handleContinueCourse}
              className="px-8 py-3.5 bg-[#58cc02] hover:brightness-110 text-white font-black text-xs rounded-2xl uppercase tracking-wider border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 transition shadow-lg"
            >
              CONTINUE
            </button>
          </div>
        </footer>

        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onSuccess={onLoginSuccess}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex flex-col justify-between">
      {/* Header Bar - matching Screenshot 1 */}
      <header className="p-6 max-w-6xl w-full mx-auto flex items-center justify-between">
        <div className="text-[#58cc02] font-black text-3xl tracking-tight">
          duolingo
        </div>

        <button className="flex items-center gap-2 text-xs font-black text-[#8097a2] hover:text-white uppercase tracking-wider transition">
          <span>SITE LANGUAGE: ENGLISH</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </header>

      {/* Hero Section - matching Screenshot 1 */}
      <main className="max-w-5xl w-full mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-center gap-12 flex-1">
        {/* Floating Mascot Graphic */}
        <div className="flex-1 flex justify-center">
          <div className="w-72 h-72 relative flex items-center justify-center drop-shadow-2xl">
            <div className="w-64 h-64 rounded-full bg-[#58cc02]/10 border-4 border-dashed border-[#58cc02]/30 flex items-center justify-center text-8xl animate-pulse">
              🦉
            </div>
          </div>
        </div>

        {/* Right CTA Text & Buttons - matching Screenshot 1 */}
        <div className="flex-1 space-y-6 text-center md:text-left max-w-md">
          <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            The most fun way to learn languages, chess, and more!
          </h1>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => setStep("get_started")}
              className="w-full py-4 bg-[#58cc02] hover:brightness-110 text-white font-black text-xs rounded-2xl uppercase tracking-wider border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 transition shadow-xl"
            >
              GET STARTED
            </button>

            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full py-4 bg-[#182730] hover:bg-[#202f36] text-[#1cb0f6] font-black text-xs rounded-2xl uppercase tracking-wider border-2 border-[#1cb0f6] active:translate-y-0.5 transition shadow-lg"
            >
              I ALREADY HAVE AN ACCOUNT
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Language Carousel Bar - matching Screenshot 1 */}
      <footer className="border-t border-[#37464f] py-4 px-6 bg-[#131f24]">
        <div className="max-w-6xl w-full mx-auto flex items-center justify-center gap-6 overflow-x-auto text-xs font-black text-[#8097a2] uppercase tracking-wider">
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇺🇸 ENGLISH
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            ♟️ CHESS
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            📐 MATH
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇪🇸 SPANISH
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇫🇷 FRENCH
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇩🇪 GERMAN
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇮🇹 ITALIAN
          </span>
          <span className="flex items-center gap-2 hover:text-white cursor-pointer transition">
            🇧🇷 PORTUGUESE
          </span>
        </div>
      </footer>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={onLoginSuccess}
        />
      )}
    </div>
  );
}
