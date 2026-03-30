"use client";

import Link from "next/link";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function submit() {
    setLoading(true);
    setError(null);
    setOk(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (e) throw e;
      setOk("Connecté. Tu peux aller sur l’app.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh bg-slate-50 px-4 py-10 text-slate-950 dark:bg-slate-900 dark:text-slate-50">
      <div className="mx-auto flex max-w-md flex-col gap-4">
        <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-950">
          <h1 className="text-xl font-semibold">Connexion</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Connecte-toi pour sauvegarder tes cours dans Supabase.
          </p>
          <label className="mt-4 block text-sm font-semibold">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950"
            type="email"
            autoComplete="email"
          />
          <label className="mt-4 block text-sm font-semibold">Mot de passe</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950"
            type="password"
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => void submit()}
            disabled={loading}
            className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

          {error ? (
            <p className="mt-3 rounded-2xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-200">
              {error}
            </p>
          ) : null}
          {ok ? (
            <p className="mt-3 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
              {ok}
            </p>
          ) : null}
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-950">
          <Link
            href="/app"
            className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
          >
            Aller à l’app
          </Link>
          <Link
            href="/signup"
            className="mt-3 block text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400"
          >
            Créer un compte
          </Link>
        </div>
      </div>
    </div>
  );
}

