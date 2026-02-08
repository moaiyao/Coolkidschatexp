"use client";

import {
  Parent,
  ChildProfile,
  DailyEntry,
  DailyReport,
} from "./types";

const KEYS = {
  PARENT: "coolkids_parent",
  CHILDREN: "coolkids_children",
  ENTRIES: "coolkids_entries",
  REPORTS: "coolkids_reports",
  CURRENT_USER: "coolkids_current_user",
} as const;

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Parent
export function getParent(): Parent | null {
  return getItem<Parent | null>(KEYS.PARENT, null);
}

export function saveParent(parent: Parent): void {
  setItem(KEYS.PARENT, parent);
}

// Children
export function getChildren(): ChildProfile[] {
  return getItem<ChildProfile[]>(KEYS.CHILDREN, []);
}

export function saveChildren(children: ChildProfile[]): void {
  setItem(KEYS.CHILDREN, children);
}

export function addChild(child: ChildProfile): void {
  const children = getChildren();
  children.push(child);
  saveChildren(children);
}

export function getChildByInviteCode(code: string): ChildProfile | undefined {
  return getChildren().find((c) => c.inviteCode === code);
}

export function getChildById(id: string): ChildProfile | undefined {
  return getChildren().find((c) => c.id === id);
}

// Daily entries
export function getEntries(): DailyEntry[] {
  return getItem<DailyEntry[]>(KEYS.ENTRIES, []);
}

export function saveEntry(entry: DailyEntry): void {
  const entries = getEntries();
  const idx = entries.findIndex(
    (e) => e.childId === entry.childId && e.date === entry.date
  );
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  setItem(KEYS.ENTRIES, entries);
}

export function getTodayEntry(childId: string): DailyEntry | undefined {
  const today = new Date().toISOString().split("T")[0];
  return getEntries().find((e) => e.childId === childId && e.date === today);
}

// Reports
export function getReports(): DailyReport[] {
  return getItem<DailyReport[]>(KEYS.REPORTS, []);
}

export function saveReport(report: DailyReport): void {
  const reports = getReports();
  const idx = reports.findIndex(
    (r) => r.childId === report.childId && r.date === report.date
  );
  if (idx >= 0) {
    reports[idx] = report;
  } else {
    reports.push(report);
  }
  setItem(KEYS.REPORTS, reports);
}

export function getReportsForChild(childId: string): DailyReport[] {
  return getReports().filter((r) => r.childId === childId);
}

// Current user session
export interface CurrentUser {
  type: "parent" | "student";
  id: string; // parent ID or child ID
}

export function getCurrentUser(): CurrentUser | null {
  return getItem<CurrentUser | null>(KEYS.CURRENT_USER, null);
}

export function setCurrentUser(user: CurrentUser | null): void {
  setItem(KEYS.CURRENT_USER, user);
}

export function logout(): void {
  setCurrentUser(null);
}

// Generate unique IDs
export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

// Generate invite codes
export function generateInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
