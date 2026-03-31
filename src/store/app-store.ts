"use client";

import { create } from "zustand";
import { AVAILABLE_SUBJECTS } from "@/lib/constants";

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
    subjectIds?: string[];
  }) => void;
  addNote: (note: CourseNote) => void;
};

export const useAppStore = create<AppState>((set) => ({
  userDisplayName: "",
  schoolLevel: "",
  streakDays: 0,
  subjects: [],
  notes: [],
  setUserProfile: (p) =>
    set((s) => {
      let nextSubjects = s.subjects;
      if (p.subjectIds) {
         nextSubjects = p.subjectIds.map(id => {
           const existing = s.subjects.find(sub => sub.id === id);
           const ref = AVAILABLE_SUBJECTS.find(sub => sub.id === id);
           return existing ? existing : { id, name: ref?.label || id, progressPct: 0 };
         });
      }
      return {
        userDisplayName: p.userDisplayName ?? s.userDisplayName,
        schoolLevel: p.schoolLevel ?? s.schoolLevel,
        streakDays: p.streakDays ?? s.streakDays,
        subjects: nextSubjects,
      };
    }),
  addNote: (note) => set((s) => ({ notes: [note, ...s.notes] })),
}));
