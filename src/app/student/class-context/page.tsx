"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, getChildById, setCurrentUser } from "@/lib/storage";
import { ChildProfile, ClassContext } from "@/lib/types";
import { getMockClassContext } from "@/lib/mock-data";

export default function ClassContextPage() {
  const router = useRouter();
  const [child, setChild] = useState<ChildProfile | null>(null);
  const [context, setContext] = useState<ClassContext | null>(null);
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
    setContext(getMockClassContext());
  }, [router]);

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  if (!mounted || !child || !context) return null;

  const completedPercentage = Math.round(
    (context.completedToday / context.totalStudents) * 100
  );

  return (
    <div className="min-h-screen bg-lavender p-4 sm:p-6">
      <div className="max-w-lg mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{child.avatarEmoji}</span>
            <h1 className="text-xl font-extrabold text-gray-800">
              Your Class Today
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Sign out
          </button>
        </div>

        {/* Completion overview */}
        <div className="bg-white rounded-2xl p-5 card-shadow">
          <h2 className="font-bold text-gray-700 mb-3">Class Participation</h2>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 bg-gray-100 rounded-full h-4">
              <div
                className="bg-purple-400 h-4 rounded-full transition-all duration-500"
                style={{ width: `${completedPercentage}%` }}
              />
            </div>
            <span className="text-sm font-bold text-gray-600">
              {context.completedToday}/{context.totalStudents}
            </span>
          </div>
          <p className="text-sm text-gray-500">
            {context.completedToday} classmates have finished their reflection today!
          </p>
        </div>

        {/* Classmate status (no names linked to answers) */}
        <div className="bg-white rounded-2xl p-5 card-shadow">
          <h2 className="font-bold text-gray-700 mb-3">Who&apos;s Done?</h2>
          <div className="flex flex-wrap gap-2">
            {context.classmates.map((mate, i) => (
              <div
                key={i}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  mate.completed
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {mate.nickname} {mate.completed ? "✓" : ""}
              </div>
            ))}
          </div>
        </div>

        {/* Anonymous answer overview */}
        <div className="bg-white rounded-2xl p-5 card-shadow">
          <h2 className="font-bold text-gray-700 mb-3">
            How Did the Class Answer?
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Anonymous overview - no individual answers shown
          </p>
          <div className="space-y-4">
            {context.answerDistribution.map((dist, i) => (
              <div key={i} className="border-l-4 border-purple-300 pl-3">
                <p className="text-xs font-bold text-gray-400 mb-1">
                  Question {dist.questionIndex + 1}
                </p>
                <p className="text-sm text-gray-600">{dist.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Encouragement */}
        <div className="bg-warmYellow rounded-2xl p-5 text-center card-shadow">
          <div className="text-3xl mb-2">🌟</div>
          <p className="font-bold text-gray-700">
            You&apos;re part of a great class!
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Every answer makes the class community stronger
          </p>
        </div>

        <div className="text-center pb-4">
          <button
            onClick={handleLogout}
            className="text-gray-500 hover:text-gray-700 text-sm font-semibold"
          >
            Done for today - Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
