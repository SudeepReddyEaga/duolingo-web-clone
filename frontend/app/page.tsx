"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import SkillNode from "@/components/SkillNode";
import WelcomeLanding from "@/components/WelcomeLanding";
import { getLearningPath, getUserStats, refillHearts, getMe } from "@/lib/api";
import { Trophy, Zap, Shield, Sparkles, BookOpen, Target, Gift, Headphones, Dumbbell, ChevronRight, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

import RightSidebar from "@/components/RightSidebar";

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState("es");
  const [pathData, setPathData] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [activeUnitIndex, setActiveUnitIndex] = useState<number>(0);
  const [isUnit2Unlocked, setIsUnit2Unlocked] = useState(false);
  const [showJumpModal, setShowJumpModal] = useState(false);

  // Load language and Unit 2 unlock state from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("selectedLanguage");
      if (saved) {
        setSelectedLanguage(saved);
      }
      const unlocked = localStorage.getItem("isUnit2Unlocked");
      if (unlocked === "true") {
        setIsUnit2Unlocked(true);
      }
    }
  }, []);

  const checkAuthAndLoad = async (lang: string = selectedLanguage) => {
    try {
      setLoading(true);
      const authRes = await getMe().catch(() => null);
      
      if (authRes && authRes.authenticated) {
        setIsAuthenticated(true);
        const [pathRes, statsRes] = await Promise.all([
          getLearningPath(lang).catch(() => null),
          getUserStats().catch(() => null),
        ]);
        setPathData(pathRes);
        setStats(statsRes);
      } else {
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error(err);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthAndLoad(selectedLanguage);
  }, [selectedLanguage]);

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedLanguage", lang);
    }
  };

  const handleRefillHearts = async () => {
    try {
      const res = await refillHearts();
      setMessage(res.message || "Hearts refilled!");
      checkAuthAndLoad(selectedLanguage);
      setTimeout(() => setMessage(""), 3000);
    } catch (err: any) {
      setMessage(err.message || "Failed to refill hearts");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleUnlockUnit2 = () => {
    setIsUnit2Unlocked(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("isUnit2Unlocked", "true");
    }
    setShowJumpModal(false);
    setActiveUnitIndex(1); // Navigate to Unit 2 at top of page!
    setMessage("🎉 Section 2 Unlocked! Now viewing Unit 2!");
    setTimeout(() => setMessage(""), 4000);
  };

  const offsets = ["translate-x-0", "-translate-x-10", "translate-x-10", "translate-x-0", "-translate-x-8", "translate-x-8"];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#131f24] text-white flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-[#58cc02] animate-spin" />
        <p className="text-sm font-extrabold text-[#8097a2] uppercase tracking-wider">
          Loading...
        </p>
      </div>
    );
  }

  if (isAuthenticated === false) {
    return (
      <WelcomeLanding
        onLoginSuccess={() => {
          if (typeof window !== "undefined") {
            localStorage.removeItem("isLoggedOut");
          }
          checkAuthAndLoad(selectedLanguage);
        }}
      />
    );
  }

  const unit1 = pathData?.units?.[0];
  const unit2 = pathData?.units?.[1];
  const currentUnit = activeUnitIndex === 1 && unit2 ? unit2 : unit1;

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex">
      {/* Left Sidebar */}
      <Sidebar selectedLanguage={selectedLanguage} />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header
          stats={stats}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={handleLanguageChange}
          onRefillHearts={handleRefillHearts}
        />

        {message && (
          <div className="bg-[#1cb0f6] text-white font-extrabold text-center py-2 px-4 shadow-md animate-bounce text-sm">
            {message}
          </div>
        )}

        <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-8 mb-20 md:mb-6">
          {/* Left / Main Path Column */}
          <div className="flex-1 space-y-8">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="w-12 h-12 text-[#58cc02] animate-spin" />
                <p className="text-sm font-extrabold text-[#8097a2] uppercase tracking-wider">
                  Loading course path...
                </p>
              </div>
            ) : activeUnitIndex === 1 && unit2 ? (
              /* UNIT 2 TOP PAGE VIEW */
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Unit 2 Header Banner with Back Arrow */}
                <div className="bg-[#1cb0f6] border-b-4 border-[#1899d6] p-6 rounded-2xl text-white shadow-xl flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setActiveUnitIndex(0)}
                      className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition border border-white/30"
                      title="Back to Unit 1"
                    >
                      <ArrowLeft className="w-6 h-6" />
                    </button>
                    <div className="space-y-1">
                      <div className="text-xs font-black uppercase tracking-wider text-white/90">
                        SECTION 1, UNIT 2
                      </div>
                      <h2 className="text-2xl font-black">{unit2.title}</h2>
                      {unit2.description && (
                        <p className="text-sm font-semibold text-white/80">{unit2.description}</p>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/guidebook/${unit2.id}`}
                    className="px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white font-black text-sm rounded-xl border border-white/40 flex items-center gap-2 uppercase tracking-wider transition shrink-0"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>GUIDEBOOK</span>
                  </Link>
                </div>

                {/* Unit 2 Full Curved Path Section - Identical map layout to Unit 1 */}
                <div className="flex flex-col items-center space-y-4 py-4 relative">
                  {/* Section 1 Skills in Unit 2 */}
                  {unit2.skills && unit2.skills.map((skill: any, sIdx: number) => {
                    const offset = offsets[sIdx % offsets.length];
                    return (
                      <div key={skill.id} className={`transition-transform ${offset}`}>
                        <SkillNode
                          skill={{ ...skill, status: "AVAILABLE" }}
                          lessonId={skill.lesson_id}
                          isFirstNode={sIdx === 0}
                        />
                      </div>
                    );
                  })}

                  {/* Section 2 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Food & Dining
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 941,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "purple",
                      mascotSide: "left",
                      mascotType: "girl"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 942, icon: "star", title: "" },
                    { id: 943, icon: "dumbbell", title: "" },
                    { id: 944, icon: "gift", title: "" },
                    { id: 945, icon: "star", title: "" },
                    { id: 946, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 1) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 3 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Phrases & Expressions
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 951,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "green",
                      mascotSide: "right",
                      mascotType: "bear"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 952, icon: "star", title: "" },
                    { id: 953, icon: "dumbbell", title: "" },
                    { id: 954, icon: "gift", title: "" },
                    { id: 955, icon: "star", title: "" },
                    { id: 956, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 2) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 4 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Travel & Activities
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 961,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "green",
                      mascotSide: "left",
                      mascotType: "boy"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 962, icon: "star", title: "" },
                    { id: 963, icon: "dumbbell", title: "" },
                    { id: 964, icon: "gift", title: "" },
                    { id: 965, icon: "star", title: "" },
                    { id: 966, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 3) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 5 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Advanced Conversations
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 971,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "blue",
                      mascotSide: "right",
                      mascotType: "guy"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 972, icon: "star", title: "" },
                    { id: 973, icon: "dumbbell", title: "" },
                    { id: 974, icon: "gift", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 4) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : unit1 ? (
              /* UNIT 1 FULL PATH VIEW */
              <div className="space-y-6">
                {/* Unit 1 Header Banner */}
                <div className="bg-[#58cc02] border-b-4 border-[#46a302] p-6 rounded-2xl text-white shadow-xl flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="text-xs font-black uppercase tracking-wider text-white/90">
                      SECTION 1, UNIT 1
                    </div>
                    <h2 className="text-2xl font-black">{unit1.title}</h2>
                    {unit1.description && (
                      <p className="text-sm font-semibold text-white/80">{unit1.description}</p>
                    )}
                  </div>

                  <Link
                    href={`/guidebook/${unit1.id}`}
                    className="px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white font-black text-sm rounded-xl border border-white/40 flex items-center gap-2 uppercase tracking-wider transition shrink-0"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>GUIDEBOOK</span>
                  </Link>
                </div>

                {/* Curved Path Section */}
                <div className="flex flex-col items-center space-y-4 py-4 relative">
                  {/* Section 1 Skills */}
                  {unit1.skills && unit1.skills.map((skill: any, sIdx: number) => {
                    const offset = offsets[sIdx % offsets.length];
                    return (
                      <div key={skill.id} className={`transition-transform ${offset}`}>
                        <SkillNode
                          skill={skill}
                          lessonId={skill.lesson_id}
                          isFirstNode={sIdx === 0}
                        />
                      </div>
                    );
                  })}

                  {/* Section 2 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Talk about food
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 901,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "purple",
                      mascotSide: "left",
                      mascotType: "girl"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 902, icon: "star", title: "" },
                    { id: 903, icon: "dumbbell", title: "" },
                    { id: 904, icon: "gift", title: "" },
                    { id: 905, icon: "star", title: "" },
                    { id: 906, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 1) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 3 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Form the plural
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 911,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "green",
                      mascotSide: "right",
                      mascotType: "bear"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 912, icon: "star", title: "" },
                    { id: 913, icon: "dumbbell", title: "" },
                    { id: 914, icon: "gift", title: "" },
                    { id: 915, icon: "star", title: "" },
                    { id: 916, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 2) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 4 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Introduce family
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 921,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "green",
                      mascotSide: "left",
                      mascotType: "boy"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 922, icon: "star", title: "" },
                    { id: 923, icon: "dumbbell", title: "" },
                    { id: 924, icon: "gift", title: "" },
                    { id: 925, icon: "star", title: "" },
                    { id: 926, icon: "trophy", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 3) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}

                  {/* Section 5 Divider & JUMP HERE Checkpoint */}
                  <div className="w-full flex items-center gap-4 my-8 px-4">
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                    <span className="font-black text-sm text-[#8097a2] uppercase tracking-wider">
                      Describe your family
                    </span>
                    <div className="flex-1 h-0.5 bg-[#37464f]" />
                  </div>

                  <SkillNode
                    skill={{
                      id: 931,
                      status: "LOCKED",
                      isJumpNode: true,
                      jumpColor: "blue",
                      mascotSide: "right",
                      mascotType: "guy"
                    }}
                    lessonId={1}
                  />

                  {[
                    { id: 932, icon: "star", title: "" },
                    { id: 933, icon: "dumbbell", title: "" },
                    { id: 934, icon: "gift", title: "" }
                  ].map((node, nIdx) => (
                    <div key={node.id} className={`transition-transform ${offsets[(nIdx + 4) % offsets.length]}`}>
                      <SkillNode
                        skill={{ id: node.id, icon: node.icon, title: node.title, status: "LOCKED" }}
                        lessonId={1}
                      />
                    </div>
                  ))}
                </div>

                {/* AT THE VERY END OF UNIT 1 (AFTER DESCRIBE YOUR FAMILY): UP NEXT SECTION 2 CARD BOX */}
                {!isUnit2Unlocked ? (
                  <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl p-8 space-y-5 text-center shadow-2xl relative max-w-xl mx-auto my-12">
                    {/* Floating UP NEXT badge at top center */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#202f36] border border-[#37464f] text-[#8097a2] text-xs font-black rounded-xl uppercase tracking-wider shadow-md">
                      UP NEXT
                    </div>

                    <div className="flex items-center justify-center gap-2 text-2xl font-black text-white pt-2">
                      <span>🔒</span>
                      <span>Section 2</span>
                    </div>

                    <p className="text-sm font-semibold text-[#8097a2] leading-relaxed max-w-md mx-auto">
                      Learn words, phrases, and grammar concepts for basic interactions
                    </p>

                    <button
                      onClick={() => setShowJumpModal(true)}
                      className="w-full py-4 border-2 border-[#37464f] hover:border-[#1cb0f6] text-[#1cb0f6] hover:bg-[#202f36] font-black text-sm rounded-2xl uppercase tracking-wider transition shadow-lg"
                    >
                      JUMP HERE?
                    </button>
                  </div>
                ) : (
                  /* UNLOCKED SECTION 2 CARD - GO TO UNIT 2 */
                  <div className="bg-[#182730] border-2 border-[#1cb0f6] rounded-3xl p-8 space-y-4 text-center shadow-2xl relative max-w-xl mx-auto my-12">
                    <div className="text-2xl font-black text-white flex items-center justify-center gap-2">
                      <span>🎉</span>
                      <span>Section 2 Unlocked!</span>
                    </div>
                    <p className="text-sm font-semibold text-[#8097a2]">
                      You passed the jump test! Advance to Unit 2 modules now.
                    </p>
                    <button
                      onClick={() => setActiveUnitIndex(1)}
                      className="w-full py-4 bg-[#1cb0f6] hover:bg-[#1899d6] text-white font-black text-sm rounded-2xl uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                    >
                      <span>GO TO UNIT 2</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 space-y-3">
                <p className="text-gray-400 font-extrabold">No path data found for this course.</p>
              </div>
            )}
          </div>

          {/* Right Widgets Sidebar */}
          <RightSidebar onRefillHearts={handleRefillHearts} />
        </main>
      </div>

      {/* JUMP HERE TEST MODAL */}
      {showJumpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-[#1cb0f6]/20 border-2 border-[#1cb0f6] flex items-center justify-center text-4xl mx-auto text-[#1cb0f6]">
              ⏩
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">Jump to Section 2?</h3>
              <p className="text-sm font-semibold text-[#8097a2] leading-relaxed">
                Pass the jump challenge to unlock Section 2 and advance to Unit 2 modules!
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={handleUnlockUnit2}
                className="w-full py-4 bg-[#58cc02] hover:bg-[#46a302] text-white font-black text-sm rounded-2xl uppercase tracking-wider border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 transition shadow-lg"
              >
                UNLOCK SECTION 2 (+50 XP)
              </button>
              <button
                onClick={() => setShowJumpModal(false)}
                className="w-full py-3 bg-[#202f36] hover:bg-[#283b44] text-[#8097a2] hover:text-white font-black text-xs rounded-2xl uppercase tracking-wider transition"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}