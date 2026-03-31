"use client";

import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { useAppStore } from "@/store/app-store";

export default function HomeAppPage() {
  const { userDisplayName, schoolLevel, streakDays, subjects } = useAppStore();

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* Top row: greeting + session + scan CTA */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bonjour <span className="font-semibold">{userDisplayName}</span> ·{" "}
            {schoolLevel}
          </p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight">
            Prêt·e pour ta révision du jour ?
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Streak : <span className="font-semibold">{streakDays}</span> jours
            consécutifs
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Prochaine session de révision
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            10 minutes · Focus "Maths"
          </p>
          <Link
            href="/app/tuteur"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
          >
            Démarrer <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Link
          href="/app/scan"
          className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 sm:col-span-2 lg:col-span-1"
        >
          <Camera className="h-5 w-5" />
          Scanner un nouveau cours
        </Link>
      </div>

      {/* Subjects grid */}
      <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
        <h2 className="text-sm font-semibold">Matières</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{s.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {s.progressPct}%
                </p>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-2 rounded-full bg-indigo-600"
                  style={{ width: `${s.progressPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
