"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  getChildById,
  getTodayEntry,
  saveEntry,
  saveReport,
  generateId,
  setCurrentUser,
} from "@/lib/storage";
import { ChildProfile, Question, DailyEntry, StudentResponse } from "@/lib/types";
import { getDailyQuestions } from "@/lib/questions";
import { generateDailyReport } from "@/lib/report-generator";

const bgColors = [
  "bg-warmYellow",
  "bg-softBlue",
  "bg-mintGreen",
  "bg-lavender",
  "bg-peach",
];

export default function StudentQuestions() {
  const router = useRouter();
  const [child, setChild] = useState<ChildProfile | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<StudentResponse[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [completed, setCompleted] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const user = getCurrentUser();
    if (!user || user.type !== "student") {
      router.push("/");
      return;
    }

    const c = getChildById(user.id);
    if (!c) {
      router.push("/");
      return;
    }

    setChild(c);
    const dailyQs = getDailyQuestions(c.grade);
    setQuestions(dailyQs);

    // Check if already completed today
    const entry = getTodayEntry(c.id);
    if (entry?.completedAt) {
      setAlreadyCompleted(true);
    }
  }, [router]);

  const handleSelectOption = (optionId: string) => {
    setCurrentAnswer(optionId);
  };

  const handleNext = () => {
    if (!currentAnswer.trim()) return;

    const response: StudentResponse = {
      questionId: questions[currentIndex].id,
      answer: currentAnswer,
      timestamp: Date.now(),
    };

    const newResponses = [...responses, response];
    setResponses(newResponses);
    setCurrentAnswer("");

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // All questions completed
      finishEntry(newResponses);
    }
  };

  const finishEntry = (finalResponses: StudentResponse[]) => {
    if (!child) return;

    const today = new Date().toISOString().split("T")[0];
    const entry: DailyEntry = {
      id: generateId(),
      childId: child.id,
      date: today,
      responses: finalResponses,
      completedAt: Date.now(),
    };

    saveEntry(entry);

    // Generate report
    const report = generateDailyReport(entry, child.nickname, child.grade);
    saveReport(report);

    setCompleted(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  if (!mounted || !child) return null;

  // Already completed today
  if (alreadyCompleted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-mintGreen">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="text-6xl">🌈</div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            All done for today!
          </h1>
          <p className="text-gray-600 text-lg">
            Great job, {child.nickname}! You&apos;ve already completed today&apos;s
            reflection. Come back tomorrow for new questions!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => router.push("/student/class-context")}
              className="w-full bg-white border-2 border-green-200 rounded-2xl px-6 py-3 text-green-700 font-semibold hover:bg-green-50 transition-colors"
            >
              See what your class is up to
            </button>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Completion screen
  if (completed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-mintGreen">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="text-7xl animate-bounce">🎉</div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Awesome job, {child.nickname}!
          </h1>
          <p className="text-gray-600 text-lg">
            You finished today&apos;s reflection! Your answers help your family
            understand your day better.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => router.push("/student/class-context")}
              className="w-full bg-green-500 text-white rounded-2xl px-6 py-4 font-bold text-lg hover:bg-green-600 transition-colors"
            >
              See what your class is up to
            </button>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  if (!question) return null;

  const progress = ((currentIndex) / questions.length) * 100;
  const bgColor = bgColors[currentIndex % bgColors.length];

  return (
    <div className={`min-h-screen flex flex-col p-4 sm:p-6 ${bgColor} transition-colors duration-500`}>
      <div className="max-w-lg mx-auto w-full flex flex-col flex-1">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{child.avatarEmoji}</span>
            <span className="font-bold text-gray-700">{child.nickname}</span>
          </div>
          <span className="text-sm font-semibold text-gray-500">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-white/50 rounded-full h-3 mb-8">
          <div
            className="bg-green-400 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question card */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
            {/* Category indicator */}
            <div className="flex items-center gap-2">
              {question.category === "academic" ? (
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                  {question.subject === "math"
                    ? "🔢 Math"
                    : question.subject === "language_arts"
                    ? "📖 Language Arts"
                    : question.subject === "geography"
                    ? "🌍 Geography"
                    : "💡 General Knowledge"}
                </span>
              ) : (
                <span className="bg-pink-100 text-pink-700 text-xs font-bold px-3 py-1 rounded-full">
                  💭 About Your Day
                </span>
              )}
            </div>

            {/* Story context */}
            {question.story && (
              <div className="bg-gray-50 rounded-2xl p-4 text-gray-600 text-sm leading-relaxed">
                {question.story}
              </div>
            )}

            {/* Question */}
            <h2 className="text-xl font-bold text-gray-800 leading-relaxed">
              {question.prompt}
            </h2>

            {/* Answer area */}
            {question.type === "multiple_choice" && question.options && (
              <div className="space-y-3">
                {question.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full text-left px-5 py-3 rounded-2xl border-2 transition-all font-medium ${
                      currentAnswer === option.id
                        ? "border-green-400 bg-green-50 text-green-800"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            )}

            {question.type === "fill_blank" && (
              <input
                type="text"
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer..."
                className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 text-lg focus:border-green-400 focus:outline-none"
                autoFocus
              />
            )}

            {question.type === "open_response" && (
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Write your thoughts..."
                rows={3}
                className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 text-lg focus:border-green-400 focus:outline-none resize-none"
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Next button */}
        <div className="mt-6 pb-4">
          <button
            onClick={handleNext}
            disabled={!currentAnswer.trim()}
            className="w-full bg-green-500 text-white rounded-2xl px-6 py-4 font-bold text-lg hover:bg-green-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {currentIndex < questions.length - 1 ? "Next" : "Finish!"}
          </button>
        </div>
      </div>
    </div>
  );
}
