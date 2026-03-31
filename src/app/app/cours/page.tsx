"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useAppStore } from "@/store/app-store";

export default function CoursPage() {
  const { notes, subjects } = useAppStore();
  const subjectName = (id: string) =>
    subjects.find((s) => s.id === id)?.name ?? id;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Cours</h1>
        <Link
          href="/app/scan"
          className="text-sm font-semibold text-indigo-600 dark:text-indigo-400"
        >
          Scanner
        </Link>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Aucun cours sauvegardé pour l'instant. Scanne ton premier cours !
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <div
              key={n.id}
              className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950"
            >
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {subjectName(n.subjectId)} ·{" "}
                {new Date(n.createdAt).toLocaleString()}
              </p>
              <h2 className="mt-1 text-base font-semibold">{n.title}</h2>
              <div className="prose prose-slate mt-3 max-w-none text-sm dark:prose-invert">
                <ReactMarkdown>
                  {n.markdown.length > 500
                    ? n.markdown.slice(0, 500) + "\n\n…"
                    : n.markdown}
                </ReactMarkdown>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
