"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getChildByInviteCode, setCurrentUser } from "@/lib/storage";

export default function StudentJoin() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleJoin = () => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed.length !== 6) {
      setError("Please enter a 6-character invite code");
      return;
    }

    const child = getChildByInviteCode(trimmed);
    if (!child) {
      setError(
        "Code not found. Please check with your parent and try again."
      );
      return;
    }

    setCurrentUser({ type: "student", id: child.id });
    router.push("/student/questions");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-mintGreen">
      <div className="max-w-md w-full text-center space-y-8">
        <button
          onClick={() => router.push("/")}
          className="text-gray-500 hover:text-gray-700 text-sm"
        >
          &larr; Back
        </button>

        <div className="space-y-3">
          <div className="text-5xl">🎒</div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Welcome, Student!
          </h1>
          <p className="text-gray-600">
            Enter your invite code to get started
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError("");
            }}
            placeholder="INVITE CODE"
            maxLength={6}
            className="w-full text-center text-3xl font-mono font-bold tracking-[0.5em] border-2 border-gray-200 rounded-2xl px-6 py-4 focus:border-green-400 focus:outline-none bg-white"
          />

          {error && (
            <p className="text-red-500 text-sm font-semibold">{error}</p>
          )}

          <button
            onClick={handleJoin}
            disabled={code.length < 6}
            className="w-full bg-green-500 text-white rounded-2xl px-6 py-4 font-bold text-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Let&apos;s Go!
          </button>
        </div>

        <p className="text-xs text-gray-400">
          Ask your parent for your invite code
        </p>
      </div>
    </div>
  );
}
