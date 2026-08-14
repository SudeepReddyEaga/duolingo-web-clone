"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, Check, Star, Headphones, Dumbbell, Trophy, Gift, FastForward, BookOpen } from "lucide-react";

interface SkillNodeProps {
  skill: {
    id: number;
    title?: string;
    icon?: string;
    status: "LOCKED" | "AVAILABLE" | "IN_PROGRESS" | "COMPLETED";
    progress_level?: number;
    lesson_id?: number;
    isJumpNode?: boolean;
    jumpColor?: string;
    mascotSide?: "left" | "right";
    mascotType?: "girl" | "bear" | "boy" | "guy";
  };
  lessonId: number;
  isFirstNode?: boolean;
}

export default function SkillNode({ skill, lessonId, isFirstNode }: SkillNodeProps) {
  const [showPopover, setShowPopover] = useState(false);

  const isCompleted = skill.status === "COMPLETED";
  const isLocked = skill.status === "LOCKED";
  const isAvailable = skill.status === "AVAILABLE" || skill.status === "IN_PROGRESS";
  const isJump = skill.isJumpNode || skill.icon === "jump";

  const targetLessonId = skill.lesson_id || lessonId;

  // Icon mapping
  const renderIcon = () => {
    const iconName = skill.icon?.toLowerCase() || "";
    if (isJump || iconName.includes("jump") || iconName.includes("fast")) return <FastForward className="w-8 h-8 text-white fill-white" />;
    if (iconName.includes("chest") || iconName.includes("gift")) return <Gift className="w-8 h-8 text-[#8097a2]" />;
    if (iconName.includes("audio") || iconName.includes("headphone")) return <Headphones className="w-8 h-8 text-[#8097a2]" />;
    if (iconName.includes("gym") || iconName.includes("dumbbell")) return <Dumbbell className="w-8 h-8 text-[#8097a2]" />;
    if (iconName.includes("trophy")) return <Trophy className="w-8 h-8 text-[#8097a2]" />;
    if (iconName.includes("book")) return <BookOpen className="w-8 h-8 text-[#8097a2]" />;
    
    if (isCompleted) return <Check className="w-10 h-10 stroke-[3.5] text-white" />;
    if (isLocked) return <Lock className="w-8 h-8 text-[#8097a2]" />;
    return <Star className="w-9 h-9 fill-white text-white" />;
  };

  return (
    <div className="relative flex flex-col items-center my-6">
      {/* START Tooltip Pill above active node - matching Image 1 */}
      {isFirstNode && (
        <div className="absolute -top-12 flex flex-col items-center z-10 animate-bounce">
          <div className="px-3.5 py-1 bg-[#182730] border-2 border-[#37464f] text-[#58cc02] text-[11px] font-black rounded-xl uppercase tracking-widest shadow-xl">
            START
          </div>
          <div className="w-0 h-0 border-x-6 border-x-transparent border-t-6 border-t-[#37464f] -mt-0.5" />
        </div>
      )}

      {/* JUMP HERE Tooltip Pill above jump node - matching full-length screenshot */}
      {isJump && (
        <div className="absolute -top-12 flex flex-col items-center z-10 animate-bounce">
          <div className={`px-3.5 py-1 text-white text-[11px] font-black rounded-xl uppercase tracking-widest shadow-xl border-2 border-white/20 ${
            skill.jumpColor === "green" ? "bg-[#58cc02]" : skill.jumpColor === "blue" ? "bg-[#1cb0f6]" : "bg-[#ce82ff]"
          }`}>
            JUMP HERE?
          </div>
          <div className={`w-0 h-0 border-x-6 border-x-transparent border-t-6 -mt-0.5 ${
            skill.jumpColor === "green" ? "border-t-[#58cc02]" : skill.jumpColor === "blue" ? "border-t-[#1cb0f6]" : "border-t-[#ce82ff]"
          }`} />
        </div>
      )}

      {/* Mascot Silhouette next to jump node - matching full-length screenshot */}
      {isJump && skill.mascotSide && (
        <div className={`absolute top-0 hidden sm:flex flex-col items-center pointer-events-none ${
          skill.mascotSide === "left" ? "right-[110%]" : "left-[110%]"
        }`}>
          <div className="w-20 h-24 relative opacity-70 drop-shadow-xl">
            <svg viewBox="0 0 100 120" className="w-full h-full">
              <ellipse cx="50" cy="110" rx="35" ry="8" fill="#182730" opacity="0.8" />
              {/* Silhouette Body */}
              <circle cx="50" cy="40" r="22" fill="#202f36" />
              <path d="M25 110 C25 65, 75 65, 75 110 Z" fill="#202f36" />
              {skill.mascotType === "girl" && (
                <path d="M20 40 Q50 10 80 40 Q80 70 50 65 Q20 70 20 40 Z" fill="#182730" />
              )}
            </svg>
          </div>
        </div>
      )}

      {/* Duo Mascot standing right next to first node - matching Image 1 */}
      {isFirstNode && (
        <div className="absolute left-[110%] top-0 hidden sm:flex flex-col items-center pointer-events-none">
          <div className="w-20 h-20 relative animate-bounce">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
              <ellipse cx="50" cy="88" rx="35" ry="8" fill="#182730" opacity="0.8" />
              <path d="M20 50 C20 18, 80 18, 80 50 C80 82, 20 82, 20 50 Z" fill="#58cc02" />
              <circle cx="36" cy="42" r="14" fill="white" />
              <circle cx="64" cy="42" r="14" fill="white" />
              <circle cx="36" cy="42" r="6" fill="#131f24" />
              <circle cx="64" cy="42" r="6" fill="#131f24" />
              <circle cx="34" cy="40" r="2" fill="white" />
              <circle cx="62" cy="40" r="2" fill="white" />
              <polygon points="50,48 43,58 57,58" fill="#ffc800" />
              <ellipse cx="50" cy="68" rx="18" ry="12" fill="#46a302" />
              <path d="M42 66 Q50 72 58 66" stroke="#58cc02" strokeWidth="2" fill="none" />
              <ellipse cx="40" cy="82" rx="6" ry="3" fill="#ffc800" />
              <ellipse cx="60" cy="82" rx="6" ry="3" fill="#ffc800" />
            </svg>
          </div>
        </div>
      )}

      {/* Main Node Circular Button */}
      <button
        disabled={isLocked && !isJump}
        onClick={() => setShowPopover(!showPopover)}
        className={`w-20 h-20 rounded-full flex items-center justify-center font-extrabold text-2xl transition shadow-xl relative ${
          isJump
            ? skill.jumpColor === "green"
              ? "bg-[#58cc02] border-b-8 border-[#46a302] text-white hover:brightness-105 active:translate-y-2 active:border-b-0"
              : skill.jumpColor === "blue"
              ? "bg-[#1cb0f6] border-b-8 border-[#1899d6] text-white hover:brightness-105 active:translate-y-2 active:border-b-0"
              : "bg-[#ce82ff] border-b-8 border-[#a552e6] text-white hover:brightness-105 active:translate-y-2 active:border-b-0"
            : isCompleted
            ? "bg-[#58cc02] border-b-8 border-[#46a302] text-white hover:brightness-105 active:translate-y-2 active:border-b-0"
            : isAvailable
            ? "bg-[#58cc02] border-b-8 border-[#46a302] text-white hover:brightness-105 active:translate-y-2 active:border-b-0"
            : "bg-[#202f36] border-b-8 border-[#182730] text-[#8097a2] cursor-not-allowed opacity-70"
        }`}
      >
        {renderIcon()}
      </button>

      {/* Skill Label below Node */}
      {skill.title && (
        <span
          className={`mt-2 font-black text-xs uppercase tracking-wider ${
            isAvailable ? "text-white" : isCompleted ? "text-[#58cc02]" : "text-[#8097a2]"
          }`}
        >
          {skill.title}
        </span>
      )}

      {/* Popover Tooltip Modal when clicked */}
      {showPopover && (
        <>
          <div
            className="fixed inset-0 z-30 bg-transparent"
            onClick={() => setShowPopover(false)}
          />

          <div className="absolute top-[100px] w-64 bg-[#182730] rounded-2xl p-4 border-2 border-[#37464f] shadow-2xl z-40 text-center space-y-3 animate-in zoom-in-95 duration-150">
            <h4 className="font-extrabold text-white text-base">{skill.title}</h4>
            <p className="text-xs font-semibold text-[#8097a2]">
              {isCompleted
                ? "You completed this skill! Practice again for extra XP."
                : "Master basic vocabulary and grammar to advance!"}
            </p>

            <Link
              href={`/lesson/${targetLessonId}`}
              className="block w-full py-3 bg-[#58cc02] text-black font-extrabold rounded-xl text-xs uppercase tracking-wider border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 transition hover:brightness-110"
            >
              {isCompleted ? "PRACTICE +5 XP" : "START +10 XP"}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
