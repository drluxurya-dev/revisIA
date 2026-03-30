"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { useAppStore } from "@/store/app-store";

export default function ProfilPage() {
  const { userDisplayName, schoolLevel, streakDays, setUserProfile } =
    useAppStore();
  const [name, setName] = useState(userDisplayName);
  const [level, setLevel] = useState(schoolLevel);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setStatus(null);
    try {
      setUserProfile({ userDisplayName: name, schoolLevel: level });

      const supabase = createSupabaseBrowserClient();
      const { data: auth } = await supabase.auth.getUser();
      const user = auth.user;
      if (user) {
        await supabase.from("profiles").upsert({
          id: user.id,
          name,
          school_level: level,
          streak_days: streakDays,
          updated_at: new Date().toISOString(),
        });
      }
      setStatus("Enregistré.");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Erreur sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      setStatus("Déconnecté.");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Erreur déconnexion.");
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <header className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
        <h1 className="text-lg font-semibold">Profil</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Streak actuel : <span className="font-semibold">{streakDays}</span>{" "}
          jours
        </p>
      </header>

      <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
        <label className="text-sm font-semibold">Nom</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950"
        />
        <label className="mt-4 block text-sm font-semibold">Niveau</label>
        <input
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="mt-2 h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950"
          placeholder="Ex: Terminale"
        />
        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
        >
          {saving ? "Enregistrement..." : "Enregistrer"}
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
        >
          Se déconnecter
        </button>

        {status ? (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {status}
          </p>
        ) : null}
      </section>

      <Link
        href="/login"
        className="rounded-2xl text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400"
      >
        Aller à Connexion
      </Link>
    </div>
  );
}

