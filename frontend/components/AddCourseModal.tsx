"use client";

import { X } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";

interface AddCourseModalProps {
  onClose: () => void;
  onSelectCourse: (code: string) => void;
}

export const ALL_COURSES = [
  { code: "es", title: "Spanish", flag: "🇪🇸", learners: "42M learners" },
  { code: "en", title: "English", flag: "🇺🇸", learners: "30M learners" },
  { code: "fr", title: "French", flag: "🇫🇷", learners: "23M learners" },
  { code: "chess", title: "Chess", flag: "♟️", learners: "21M learners" },
  { code: "ja", title: "Japanese", flag: "🇯🇵", learners: "18M learners" },
  { code: "de", title: "German", flag: "🇩🇪", learners: "16M learners" },
  { code: "math", title: "Math", flag: "📐", learners: "14M learners" },
  { code: "hi", title: "Hindi", flag: "🇮🇳", learners: "14M learners" },
  { code: "ko", title: "Korean", flag: "🇰🇷", learners: "12M learners" },
  { code: "it", title: "Italian", flag: "🇮🇹", learners: "10M learners" },
  { code: "zh", title: "Chinese", flag: "🇨🇳", learners: "9.5M learners" },
  { code: "ru", title: "Russian", flag: "🇷🇺", learners: "7.8M learners" },
  { code: "ar", title: "Arabic", flag: "🇦🇪", learners: "6.2M learners" },
  { code: "pt", title: "Portuguese", flag: "🇧🇷", learners: "5.5M learners" },
  { code: "tr", title: "Turkish", flag: "🇹🇷", learners: "3.9M learners" },
  { code: "nl", title: "Dutch", flag: "🇳🇱", learners: "2.1M learners" },
  { code: "uk", title: "Ukrainian", flag: "🇺🇦", learners: "1.9M learners" },
  { code: "sv", title: "Swedish", flag: "🇸🇪", learners: "1.6M learners" },
  { code: "pl", title: "Polish", flag: "🇵🇱", learners: "1.5M learners" },
  { code: "el", title: "Greek", flag: "🇬🇷", learners: "1.4M learners" },
  { code: "vi", title: "Vietnamese", flag: "🇻🇳", learners: "1.3M learners" },
  { code: "ga", title: "Irish", flag: "🇮🇪", learners: "1.2M learners" },
  { code: "he", title: "Hebrew", flag: "🇮🇱", learners: "1.1M learners" },
  { code: "te", title: "Telugu", flag: "🇮🇳", learners: "8.5M learners" },
];

export default function AddCourseModal({ onClose, onSelectCourse }: AddCourseModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#131f24] border-2 border-[#37464f] rounded-3xl p-8 shadow-2xl text-white space-y-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-[#37464f] pb-4">
          <button
            onClick={onClose}
            className="text-[#8097a2] hover:text-white p-2 rounded-xl hover:bg-[#182730] transition"
          >
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-black text-white text-center flex-1">
            Courses for English speakers
          </h2>
          <div className="w-10" />
        </div>

        {/* Courses Grid */}
        <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-2">
          {ALL_COURSES.map((course) => (
            <button
              key={course.code}
              onClick={() => {
                onSelectCourse(course.code);
                onClose();
              }}
              className="p-4 bg-[#182730] border-2 border-[#37464f] hover:border-[#1cb0f6] rounded-2xl flex items-center gap-4 transition text-left group shadow-lg"
            >
              <FlagIcon code={course.code} size="lg" className="group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-black text-sm text-white group-hover:text-[#1cb0f6] transition">
                  {course.title}
                </div>
                <div className="text-xs font-semibold text-[#8097a2]">
                  {course.learners}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
