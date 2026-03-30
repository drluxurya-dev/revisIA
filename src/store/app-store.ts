"use client";

import { create } from "zustand";

export type Subject = {
  id: string;
  name: string;
  progressPct: number; // MVP: fake progress
};

export type CourseNote = {
  id: string;
  subjectId: string;
  title: string;
  markdown: string;
  createdAt: string;
  imagePath?: string | null;
};

type AppState = {
  userDisplayName: string;
  schoolLevel: string;
  streakDays: number;
  subjects: Subject[];
  notes: CourseNote[];
  setUserProfile: (p: {
    userDisplayName?: string;
    schoolLevel?: string;
    streakDays?: number;
  }) => void;
  addNote: (note: CourseNote) => void;
};

export const useAppStore = create<AppState>((set) => ({
  userDisplayName: "Rosaline",
  schoolLevel: "Terminale",
  streakDays: 3,
  subjects: [
    { id: "maths", name: "Maths", progressPct: 42 },
    { id: "philo", name: "Philo", progressPct: 18 },
    { id: "histoire", name: "Histoire", progressPct: 31 },
  ],
  notes: [],
  setUserProfile: (p) =>
    set((s) => ({
      userDisplayName: p.userDisplayName ?? s.userDisplayName,
      schoolLevel: p.schoolLevel ?? s.schoolLevel,
      streakDays: p.streakDays ?? s.streakDays,
    })),
  addNote: (note) => set((s) => ({ notes: [note, ...s.notes] })),
}));

