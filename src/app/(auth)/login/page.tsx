"use client";

import Link from "next/link";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (e) throw e;
      router.push("/app");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur de connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-md flex flex-col gap-6">
        
        <Link href="/" className="font-serif text-3xl tracking-tight text-center mb-4">
          Revis<span className="font-bold">IA</span>
        </Link>
        
        <div className="rounded-3xl border border-border bg-card p-8 shadow-2xl flex flex-col gap-6">
          <div className="text-center">
             <h1 className="font-serif text-2xl font-light">Connexion</h1>
             <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
               Retourner à l'essentiel
             </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="flex flex-col gap-4 mt-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
                type="email"
                required
              />
            </div>
            
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Mot de passe</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
                type="password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center rounded-2xl bg-foreground px-4 py-4 text-sm font-bold uppercase tracking-widest text-background hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Se Connecter"}
            </button>
            
            {error && (
              <p className="mt-2 text-center text-sm font-medium text-destructive">
                {error}
              </p>
            )}
          </form>
        </div>

        <div className="text-center">
          <Link
            href="/signup"
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
          >
            Je n'ai pas encore de compte
          </Link>
        </div>
      </div>
    </div>
  );
}
