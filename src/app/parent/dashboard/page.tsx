"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getParent,
  getChildren,
  addChild,
  getCurrentUser,
  setCurrentUser,
  generateId,
  generateInviteCode,
  getReportsForChild,
} from "@/lib/storage";
import { Parent, ChildProfile, DailyReport } from "@/lib/types";
import { avatarEmojis } from "@/lib/mock-data";

export default function ParentDashboard() {
  const router = useRouter();
  const [parent, setParent] = useState<Parent | null>(null);
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [showAddChild, setShowAddChild] = useState(false);
  const [newChildName, setNewChildName] = useState("");
  const [newChildGrade, setNewChildGrade] = useState(2);
  const [newChildClass, setNewChildClass] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("🦊");
  const [reports, setReports] = useState<Record<string, DailyReport[]>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const user = getCurrentUser();
    if (!user || user.type !== "parent") {
      router.push("/");
      return;
    }
    const p = getParent();
    setParent(p);
    const allChildren = getChildren();
    setChildren(allChildren);

    const reportMap: Record<string, DailyReport[]> = {};
    for (const child of allChildren) {
      reportMap[child.id] = getReportsForChild(child.id);
    }
    setReports(reportMap);
  }, [router]);

  const handleAddChild = () => {
    if (!newChildName.trim()) return;

    const child: ChildProfile = {
      id: generateId(),
      parentId: parent?.id || "",
      nickname: newChildName.trim(),
      grade: newChildGrade,
      className: newChildClass || undefined,
      inviteCode: generateInviteCode(),
      avatarEmoji: selectedEmoji,
    };

    addChild(child);
    setChildren([...children, child]);
    setShowAddChild(false);
    setNewChildName("");
    setNewChildClass("");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  if (!mounted || !parent) return null;

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-softBlue p-4 sm:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800">
              Hi, {parent.name}!
            </h1>
            <p className="text-gray-500 text-sm">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Sign out
          </button>
        </div>

        {/* Children cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-700">Your Children</h2>
            <button
              onClick={() => setShowAddChild(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              + Add Child
            </button>
          </div>

          {children.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center card-shadow">
              <div className="text-4xl mb-3">👶</div>
              <p className="text-gray-600 font-semibold">No children yet</p>
              <p className="text-gray-400 text-sm mt-1">
                Add a child profile to get started
              </p>
            </div>
          ) : (
            children.map((child) => {
              const childReports = reports[child.id] || [];
              const todayReport = childReports.find((r) => r.date === today);
              const latestReport =
                childReports.length > 0
                  ? childReports.sort((a, b) => b.generatedAt - a.generatedAt)[0]
                  : null;

              return (
                <div
                  key={child.id}
                  className="bg-white rounded-2xl p-5 card-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{child.avatarEmoji}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">
                        {child.nickname}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        Grade {child.grade}
                        {child.className ? ` - ${child.className}` : ""}
                      </p>

                      {/* Invite code */}
                      <div className="mt-2 bg-gray-50 rounded-lg px-3 py-2 inline-block">
                        <p className="text-xs text-gray-400">Invite Code</p>
                        <p className="font-mono font-bold text-blue-600 tracking-wider">
                          {child.inviteCode}
                        </p>
                      </div>

                      {/* Today's status */}
                      <div className="mt-3">
                        {todayReport ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 bg-green-400 rounded-full" />
                              <span className="text-sm text-green-700 font-semibold">
                                Today&apos;s reflection completed
                              </span>
                            </div>
                            <button
                              onClick={() =>
                                router.push(
                                  `/parent/report?childId=${child.id}&date=${today}`
                                )
                              }
                              className="bg-mintGreen text-green-800 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-200 transition-colors"
                            >
                              View Today&apos;s Report
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-gray-300 rounded-full" />
                            <span className="text-sm text-gray-500">
                              Waiting for today&apos;s reflection
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Past reports */}
                      {latestReport && !todayReport && (
                        <button
                          onClick={() =>
                            router.push(
                              `/parent/report?childId=${child.id}&date=${latestReport.date}`
                            )
                          }
                          className="mt-2 text-sm text-blue-500 hover:text-blue-700"
                        >
                          View latest report ({latestReport.date})
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Add Child Modal */}
        {showAddChild && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full card-shadow space-y-4">
              <h3 className="text-xl font-bold text-gray-800">
                Add Child Profile
              </h3>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Nickname
                </label>
                <input
                  type="text"
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="e.g. Emma"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Grade
                </label>
                <select
                  value={newChildGrade}
                  onChange={(e) => setNewChildGrade(Number(e.target.value))}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:border-blue-400 focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Class (optional)
                </label>
                <input
                  type="text"
                  value={newChildClass}
                  onChange={(e) => setNewChildClass(e.target.value)}
                  placeholder="e.g. 2A"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Avatar
                </label>
                <div className="flex flex-wrap gap-2">
                  {avatarEmojis.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => setSelectedEmoji(emoji)}
                      className={`text-2xl p-2 rounded-xl transition-all ${
                        selectedEmoji === emoji
                          ? "bg-blue-100 ring-2 ring-blue-400 scale-110"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddChild(false)}
                  className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2 text-gray-600 font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddChild}
                  disabled={!newChildName.trim()}
                  className="flex-1 bg-blue-500 text-white rounded-xl px-4 py-2 font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Child
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
