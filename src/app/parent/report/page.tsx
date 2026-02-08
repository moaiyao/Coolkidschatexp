"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCurrentUser, getReports, getChildById } from "@/lib/storage";
import { DailyReport, ChildProfile } from "@/lib/types";

function EmotionBadge({ state }: { state: string }) {
  const config: Record<string, { bg: string; text: string; emoji: string; label: string }> = {
    positive: { bg: "bg-green-100", text: "text-green-800", emoji: "😊", label: "Positive" },
    neutral: { bg: "bg-blue-100", text: "text-blue-800", emoji: "😌", label: "Neutral" },
    low_energy: { bg: "bg-orange-100", text: "text-orange-800", emoji: "😴", label: "Low Energy" },
  };
  const c = config[state] || config.neutral;

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${c.bg} ${c.text}`}>
      {c.emoji} {c.label}
    </span>
  );
}

function ReportContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const childId = searchParams.get("childId");
  const date = searchParams.get("date");
  const [report, setReport] = useState<DailyReport | null>(null);
  const [child, setChild] = useState<ChildProfile | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const user = getCurrentUser();
    if (!user || user.type !== "parent") {
      router.push("/");
      return;
    }
    if (!childId || !date) {
      router.push("/parent/dashboard");
      return;
    }

    const c = getChildById(childId);
    setChild(c);

    const allReports = getReports();
    const found = allReports.find((r) => r.childId === childId && r.date === date);
    setReport(found || null);
  }, [router, childId, date]);

  if (!mounted) return null;

  if (!report || !child) {
    return (
      <div className="min-h-screen bg-softBlue flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 text-center card-shadow max-w-md">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-gray-600 font-semibold">No report found</p>
          <p className="text-gray-400 text-sm mt-1">
            {child?.nickname || "This child"} hasn&apos;t completed today&apos;s reflection yet
          </p>
          <button
            onClick={() => router.push("/parent/dashboard")}
            className="mt-4 text-blue-500 hover:text-blue-700 font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const dateStr = new Date(report.date + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-softBlue p-4 sm:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/parent/dashboard")}
            className="text-gray-500 hover:text-gray-700"
          >
            &larr;
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800">
              {child.avatarEmoji} {child.nickname}&apos;s Report
            </h1>
            <p className="text-gray-500 text-sm">{dateStr}</p>
          </div>
        </div>

        {/* Emotional State */}
        <div className="bg-white rounded-2xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-700">How They&apos;re Feeling</h2>
            <EmotionBadge state={report.emotionalState} />
          </div>
          <p className="text-gray-600 leading-relaxed">{report.emotionalSummary}</p>
        </div>

        {/* Learning Observations */}
        <div className="bg-white rounded-2xl p-5 card-shadow">
          <h2 className="font-bold text-gray-700 mb-3">Learning Observations</h2>
          <div className="space-y-3">
            {report.learningObservations.map((obs, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    obs.smooth ? "bg-green-400" : "bg-orange-400"
                  }`}
                />
                <div>
                  <span className="text-sm font-semibold text-gray-500">
                    {obs.subject}
                  </span>
                  <p className="text-gray-600">{obs.observation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-peach rounded-2xl p-5 card-shadow">
          <h2 className="font-bold text-gray-700 mb-3">
            Things You Can Try Together
          </h2>
          <div className="space-y-3">
            {report.suggestions.map((suggestion, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-lg">💡</span>
                <p className="text-gray-700">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 pb-4">
          This report is based on your child&apos;s daily reflection.
          It&apos;s meant to be a conversation starter, not an assessment.
        </p>
      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-softBlue flex items-center justify-center"><div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" /></div>}>
      <ReportContent />
    </Suspense>
  );
}
