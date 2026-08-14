"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { X, Heart, CheckCircle, XCircle, Volume2, Flag, Sparkles } from "lucide-react";
import { getLesson, submitLesson, getUserStats, refillHearts } from "@/lib/api";
import HexagonGem from "@/components/HexagonGem";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = Number(params?.id || 1);

  const [lesson, setLesson] = useState<any>(null);
  const [userStats, setUserStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Exercise State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [wordBankSelected, setWordBankSelected] = useState<string[]>([]);
  const [inputAnswer, setInputAnswer] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hearts, setHearts] = useState(5);
  const [totalXpEarned, setTotalXpEarned] = useState(0);
  const [heartsLost, setHeartsLost] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showOutofHearts, setShowOutofHearts] = useState(false);

  // Speech Synthesis Helper
  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const cleanText = text.replace(/\(.*?\)/g, "").trim();
        if (!cleanText) return;
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.error("TTS error:", e);
      }
    }
  };

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const [lData, sData] = await Promise.all([
          getLesson(lessonId),
          getUserStats().catch(() => null),
        ]);
        setLesson(lData);
        if (sData) {
          setUserStats(sData);
          setHearts(sData.hearts ?? 5);
        }
      } catch (err) {
        console.error("Failed to load lesson:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [lessonId]);

  // Auto-speak question when current exercise loads
  useEffect(() => {
    if (lesson && lesson.exercises && lesson.exercises[currentIndex]) {
      const q = lesson.exercises[currentIndex].question;
      speakText(q);
    }
  }, [currentIndex, lesson]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#131f24] text-white flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 border-4 border-[#58cc02] border-t-transparent rounded-full animate-spin" />
        <p className="font-extrabold text-[#8097a2] text-lg">Preparing your lesson...</p>
      </div>
    );
  }

  if (!lesson || !lesson.exercises || lesson.exercises.length === 0) {
    return (
      <div className="min-h-screen bg-[#131f24] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Lesson Not Found</h2>
        <p className="text-[#8097a2]">Could not find exercises for this lesson.</p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 bg-[#58cc02] text-white font-extrabold rounded-xl border-b-4 border-[#46a302]"
        >
          RETURN TO HOME
        </button>
      </div>
    );
  }

  const currentExercise = lesson.exercises[currentIndex];
  const progressPercent = (currentIndex / lesson.exercises.length) * 100;

  // Speak option text when selected
  const handleSelectOption = (opt: string) => {
    if (isChecked) return;
    setSelectedOption(opt);
    speakText(opt);
  };

  const handleToggleWord = (word: string) => {
    if (isChecked) return;
    if (wordBankSelected.includes(word)) {
      setWordBankSelected(wordBankSelected.filter((w) => w !== word));
    } else {
      setWordBankSelected([...wordBankSelected, word]);
      speakText(word);
    }
  };

  const handleCheck = () => {
    if (isChecked) return;

    let userAns = "";
    if (currentExercise.type === "MULTIPLE_CHOICE" || currentExercise.type === "FILL_IN_BLANK") {
      userAns = selectedOption || inputAnswer.trim();
    } else if (currentExercise.type === "WORD_BANK") {
      userAns = wordBankSelected.join(" ");
    } else {
      userAns = inputAnswer.trim();
    }

    const userClean = userAns.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
    const correctOptions = currentExercise.correct_answer.split("/").map((opt: string) => opt.trim());

    const correct = correctOptions.some((opt: string) => {
      const optLower = opt.toLowerCase();
      const optClean = optLower.replace(/[^a-z0-9]/g, "");
      return (
        userAns.toLowerCase().trim() === optLower ||
        (userClean.length > 0 && userClean === optClean)
      );
    });

    setIsCorrect(correct);
    setIsChecked(true);

    if (correct) {
      setTotalXpEarned((prev) => prev + (currentExercise.xp_value || 3));
      speakText("Awesome");
    } else {
      const newHearts = Math.max(0, hearts - 1);
      setHearts(newHearts);
      setHeartsLost((prev) => prev + 1);
      if (newHearts === 0) {
        setShowOutofHearts(true);
      }
    }
  };

  const handleContinue = async () => {
    setIsChecked(false);
    setSelectedOption(null);
    setWordBankSelected([]);
    setInputAnswer("");

    if (currentIndex + 1 < lesson.exercises.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      try {
        await submitLesson(lesson.id, {
          xp_earned: totalXpEarned + (lesson.xp_reward || 10),
          hearts_lost: heartsLost,
          completed: true,
        });
      } catch (err) {
        console.error("Failed to submit lesson:", err);
      }
      setIsFinished(true);
    }
  };

  const handleRefillAndResume = async () => {
    try {
      await refillHearts();
      setHearts(5);
      setShowOutofHearts(false);
    } catch (err) {
      alert("Not enough gems to refill hearts!");
    }
  };

  // Lesson Finished Screen Matching Modern Duolingo Screenshot
  if (isFinished) {
    const accuracy = Math.round(
      ((lesson.exercises.length - heartsLost) / lesson.exercises.length) * 100
    );

    return (
      <div className="min-h-screen bg-[#131f24] text-white flex flex-col justify-between p-6">
        {/* Radiating burst lines & Celebratory Mascot */}
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          <div className="text-4xl animate-pulse text-[#58cc02]">✨</div>
          <div className="flex items-center gap-4 text-6xl">
            <span>🦉</span>
            <span className="animate-bounce">🏃‍♂️</span>
          </div>

          <h1 className="text-3xl font-black text-[#ffc800] tracking-wide">
            Lesson Complete!
          </h1>

          {/* Stat Cards Container */}
          <div className="flex justify-center gap-4 w-full max-w-md my-4">
            {/* TOTAL XP Card */}
            <div className="flex-1 bg-[#182730] border-2 border-[#37464f] rounded-2xl overflow-hidden text-center shadow-xl">
              <div className="bg-amber-400 py-1.5 px-3 font-black text-xs text-black uppercase tracking-wider">
                TOTAL XP
              </div>
              <div className="p-4 flex items-center justify-center gap-2">
                <span className="text-xl">⚡</span>
                <span className="text-2xl font-black text-amber-400">
                  {totalXpEarned + lesson.xp_reward}
                </span>
              </div>
            </div>

            {/* ACCURACY Card */}
            <div className="flex-1 bg-[#182730] border-2 border-[#37464f] rounded-2xl overflow-hidden text-center shadow-xl">
              <div className="bg-[#58cc02] py-1.5 px-3 font-black text-xs text-black uppercase tracking-wider">
                AMAZING
              </div>
              <div className="p-4 flex items-center justify-center gap-2">
                <span className="text-xl">🎯</span>
                <span className="text-2xl font-black text-[#58cc02]">
                  {accuracy}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Actions */}
        <footer className="w-full max-w-4xl mx-auto py-4 px-6 border-t-2 border-[#37464f] flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-[#182730] hover:bg-[#202f36] text-[#8097a2] hover:text-white font-extrabold text-xs rounded-2xl border-2 border-[#37464f] uppercase transition"
          >
            REVIEW LESSON
          </button>

          <button
            onClick={() => router.push("/")}
            className="px-10 py-3.5 bg-[#58cc02] text-black font-extrabold text-sm rounded-2xl border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 uppercase transition hover:brightness-110"
          >
            CONTINUE
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex flex-col justify-between">
      {/* Top Header Bar Matching Duolingo Screenshot */}
      <header className="max-w-4xl w-full mx-auto px-6 py-6 flex items-center gap-6">
        <button
          onClick={() => router.push("/")}
          className="text-[#8097a2] hover:text-white p-1 rounded-full hover:bg-[#182730] transition"
        >
          <X className="w-7 h-7" />
        </button>

        {/* Lime Green Progress Bar */}
        <div className="flex-1 h-3.5 bg-[#202f36] rounded-full overflow-hidden border border-[#37464f]">
          <div
            className="h-full bg-[#58cc02] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Hearts */}
        <div className="flex items-center gap-2 text-[#ff4b4b] font-extrabold text-lg">
          <Heart className="w-6 h-6 fill-[#ff4b4b]" />
          <span>{hearts}</span>
        </div>
      </header>

      {/* Main Question Container Matching Duolingo Chat Character Layout */}
      <main className="max-w-2xl w-full mx-auto px-6 py-8 flex-1 flex flex-col justify-center space-y-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide text-center">
          Complete the chat
        </h2>

        {/* Duolingo Character Chat Bubble Container */}
        <div className="space-y-4">
          {/* Character 1 Question Bubble */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-pink-300 flex items-center justify-center text-2xl shrink-0 border-2 border-pink-400">
              👩🏻‍🦰
            </div>

            <div className="bg-[#182730] border-2 border-[#37464f] rounded-2xl p-4 flex items-center gap-3 shadow-lg flex-1">
              <button
                onClick={() => speakText(currentExercise.question)}
                className="p-2 bg-[#1cb0f6] hover:bg-[#1899d6] text-white rounded-xl transition shrink-0"
                title="Speak text"
              >
                <Volume2 className="w-5 h-5 fill-white" />
              </button>
              <p className="font-extrabold text-base text-white">
                {currentExercise.question}
              </p>
            </div>
          </div>

          {/* Character 2 Empty Response Bubble */}
          <div className="flex justify-end items-center gap-3">
            <div className="bg-[#182730] border-2 border-[#37464f] rounded-2xl px-6 py-3 text-[#8097a2] font-black tracking-widest text-sm shadow-md">
              {selectedOption ? selectedOption : "_________"}
            </div>
            <div className="w-12 h-12 rounded-full bg-amber-200 flex items-center justify-center text-2xl shrink-0 border-2 border-amber-300">
              👦
            </div>
          </div>
        </div>

        {/* MULTIPLE CHOICE & FILL IN BLANK EXERCISES */}
        {(currentExercise.type === "MULTIPLE_CHOICE" || currentExercise.type === "FILL_IN_BLANK") && currentExercise.options && (
          <div className="space-y-3 pt-4">
            {currentExercise.options.map((opt: string, i: number) => {
              const isSelected = selectedOption === opt;
              return (
                <button
                  key={opt}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full p-4 rounded-2xl font-extrabold text-base text-left border-2 transition flex items-center gap-4 ${
                    isSelected
                      ? "border-[#58cc02] bg-[#182730] text-[#58cc02] shadow-lg"
                      : "border-[#37464f] bg-[#182730] hover:bg-[#202f36] text-white"
                  }`}
                >
                  <span className="w-7 h-7 rounded-lg border-2 border-[#37464f] flex items-center justify-center text-xs text-[#8097a2] font-black">
                    {i + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* WORD BANK EXERCISE */}
        {currentExercise.type === "WORD_BANK" && currentExercise.options && (
          <div className="space-y-6">
            {/* Selected Words Line */}
            <div className="min-h-[64px] p-3 rounded-2xl border-b-2 border-[#37464f] bg-[#182730] flex flex-wrap gap-2 items-center">
              {wordBankSelected.map((word) => (
                <button
                  key={word}
                  onClick={() => handleToggleWord(word)}
                  className="px-4 py-2 bg-[#202f36] rounded-xl border-2 border-b-4 border-[#1cb0f6] text-[#1cb0f6] font-extrabold shadow-sm active:translate-y-0.5"
                >
                  {word}
                </button>
              ))}
            </div>

            {/* Word Bank Chips */}
            <div className="flex flex-wrap gap-3 justify-center pt-4">
              {currentExercise.options.map((word: string) => {
                const isUsed = wordBankSelected.includes(word);
                return (
                  <button
                    key={word}
                    disabled={isUsed}
                    onClick={() => handleToggleWord(word)}
                    className={`px-4 py-2.5 rounded-xl border-2 border-b-4 font-extrabold transition ${
                      isUsed
                        ? "bg-[#182730] border-[#202f36] text-[#37464f] cursor-not-allowed border-b-0"
                        : "bg-[#182730] border-[#37464f] hover:bg-[#202f36] text-white"
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TRANSLATE / TYPE EXERCISE */}
        {currentExercise.type === "TRANSLATE" && (
          <div>
            <textarea
              rows={3}
              value={inputAnswer}
              onChange={(e) => setInputAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full p-4 rounded-2xl border-2 border-[#37464f] bg-[#182730] text-white font-extrabold text-lg focus:border-[#1cb0f6] focus:outline-none resize-none"
            />
          </div>
        )}
      </main>

      {/* Bottom Footer Feedback Banner Matching Duolingo Screenshot */}
      <footer
        className={`w-full py-6 px-6 border-t-2 transition-colors ${
          isChecked
            ? isCorrect
              ? "bg-[#202f36] border-[#58cc02]"
              : "bg-[#202f36] border-[#ff4b4b]"
            : "bg-[#131f24] border-[#37464f]"
        }`}
      >
        <div className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left Feedback Status & Action Tools */}
          {isChecked ? (
            <div className="flex items-center gap-4">
              {isCorrect ? (
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#58cc02]/20 flex items-center justify-center text-[#58cc02] border-2 border-[#58cc02]">
                    <CheckCircle className="w-8 h-8 fill-[#58cc02] text-[#131f24]" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-[#58cc02]">Nice job!</h3>
                    <div className="flex items-center gap-4 text-xs font-black text-[#8097a2] mt-1">
                      <span className="cursor-pointer hover:text-white">zz TOO EASY</span>
                      <span className="cursor-pointer hover:text-white">🏔️ TOO DIFFICULT</span>
                      <span className="cursor-pointer hover:text-white flex items-center gap-1">
                        <Flag className="w-3.5 h-3.5" /> REPORT
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#ff4b4b]/20 flex items-center justify-center text-[#ff4b4b] border-2 border-[#ff4b4b]">
                    <XCircle className="w-8 h-8 fill-[#ff4b4b] text-[#131f24]" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-[#ff4b4b]">Incorrect!</h3>
                    <p className="text-sm font-extrabold text-[#ff4b4b]">
                      Correct answer: {currentExercise.correct_answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div />
          )}

          {/* Action Button */}
          {!isChecked ? (
            <button
              onClick={handleCheck}
              disabled={
                currentExercise.type === "MULTIPLE_CHOICE" || currentExercise.type === "FILL_IN_BLANK"
                  ? !selectedOption && !inputAnswer.trim()
                  : currentExercise.type === "WORD_BANK"
                  ? wordBankSelected.length === 0
                  : !inputAnswer.trim()
              }
              className="w-full sm:w-auto px-12 py-3.5 bg-[#58cc02] text-black font-extrabold text-base rounded-2xl border-b-4 border-[#46a302] active:border-b-0 active:translate-y-1 transition disabled:opacity-40 uppercase tracking-wider hover:brightness-110"
            >
              CHECK
            </button>
          ) : (
            <button
              onClick={handleContinue}
              className={`w-full sm:w-auto px-12 py-3.5 font-extrabold text-base rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition text-black uppercase tracking-wider ${
                isCorrect
                  ? "bg-[#58cc02] border-[#46a302]"
                  : "bg-[#ff4b4b] border-[#ea2b2b] text-white"
              }`}
            >
              CONTINUE
            </button>
          )}
        </div>
      </footer>

      {/* Out of Hearts Modal */}
      {showOutofHearts && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#182730] border-2 border-[#37464f] rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="text-6xl">💔</div>
            <h2 className="text-2xl font-extrabold text-white">You're out of hearts!</h2>
            <p className="text-xs font-semibold text-[#8097a2]">
              Refill hearts for 50 gems to keep practicing without losing your streak.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleRefillAndResume}
                className="w-full py-3.5 bg-[#1cb0f6] text-white font-extrabold text-sm rounded-xl border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition uppercase hover:brightness-110 flex items-center justify-center gap-2"
              >
                <HexagonGem className="w-5 h-5" />
                <span>REFILL HEARTS (50 GEMS)</span>
              </button>
              <button
                onClick={() => router.push("/")}
                className="w-full py-3 bg-[#202f36] text-[#8097a2] font-extrabold text-sm rounded-xl hover:bg-[#283b44] hover:text-white transition uppercase"
              >
                RETURN HOME
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
