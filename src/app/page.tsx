"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/storage";

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const user = getCurrentUser();
    if (user) {
      if (user.type === "parent") {
        router.push("/parent/dashboard");
      } else {
        router.push("/student/questions");
      }
    }
  }, [router]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-warmYellow">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Logo area */}
        <div className="space-y-3">
          <div className="text-6xl">🌟</div>
          <h1 className="text-4xl font-extrabold text-gray-800">CoolKids</h1>
          <p className="text-lg text-gray-600">
            Daily reflection for happy learners
          </p>
        </div>

        {/* Sign in options */}
        <div className="space-y-4">
          <button
            onClick={() => router.push("/parent/signin")}
            className="w-full bg-white border-2 border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-center gap-3 hover:border-blue-300 hover:bg-softBlue transition-all card-shadow"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-gray-700 font-semibold text-lg">
              I&apos;m a Parent
            </span>
          </button>

          <button
            onClick={() => router.push("/student/join")}
            className="w-full bg-white border-2 border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-center gap-3 hover:border-green-300 hover:bg-mintGreen transition-all card-shadow"
          >
            <span className="text-3xl">🎒</span>
            <span className="text-gray-700 font-semibold text-lg">
              I&apos;m a Student
            </span>
          </button>
        </div>

        <p className="text-sm text-gray-400">
          A safe, fun space for daily reflection
        </p>
      </div>
    </div>
  );
}
