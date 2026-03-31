"use client";

import Link from "next/link";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { SCHOOL_LEVELS, AVAILABLE_SUBJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [schoolLevel, setSchoolLevel] = useState(SCHOOL_LEVELS[4]); // "Seconde" par défaut
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const toggleSubject = (id: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  async function submit() {
    if (!name.trim()) {
      setError("Le prénom est obligatoire.");
      return;
    }

    setLoading(true);
    setError(null);
    setOk(null);
    
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: e } = await supabase.auth.signUp({
        email,
        password,
      });
      if (e) throw e;

      const userId = data.user?.id;
      if (userId) {
        await supabase.from("profiles").upsert({
          id: userId,
          name,
          school_level: schoolLevel,
          streak_days: 0,
          subjects: selectedSubjects,
          updated_at: new Date().toISOString(),
        });
      }

      setOk("Compte créé. Pensez à vérifier votre email si requis, ou connectez-vous directement.");
      
      setTimeout(() => {
        router.push("/login");
      }, 3000);
      
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inscription.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-2xl flex flex-col gap-6 my-12">
        
        <Link href="/" className="font-serif text-3xl tracking-tight text-center mb-4">
          Revis<span className="font-bold">IA</span>
        </Link>

        <div className="rounded-3xl border border-border bg-card p-8 shadow-2xl flex flex-col gap-6">
          <div className="text-center">
             <h1 className="font-serif text-2xl font-light">Créer un compte</h1>
             <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
               Le savoir, sans le bruit.
             </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="flex flex-col gap-6 mt-2">
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Prénom</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
                  type="text"
                  placeholder="Jean, Marie..."
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Niveau Scolaire</label>
                <select
                  value={schoolLevel}
                  onChange={(e) => setSchoolLevel(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors appearance-none cursor-pointer"
                >
                  {SCHOOL_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Mes Matières</label>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_SUBJECTS.map((subject) => {
                  const isSelected = selectedSubjects.includes(subject.id);
                  return (
                    <button
                      type="button"
                      key={subject.id}
                      onClick={() => toggleSubject(subject.id)}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                        isSelected 
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {subject.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-2 border-t border-border pt-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
                  type="email"
                />
              </div>
              
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Mot de passe</label>
                <input
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
                  type="password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center rounded-2xl bg-foreground px-4 py-4 text-sm font-bold uppercase tracking-widest text-background hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "S'inscrire"}
            </button>
            
            {error && (
              <p className="mt-2 text-center text-sm font-medium text-destructive">
                {error}
              </p>
            )}
            {ok && (
              <p className="mt-2 text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {ok}
              </p>
            )}
          </form>
        </div>

        <div className="text-center">
          <Link
            href="/login"
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
          >
            J'ai déjà un compte
          </Link>
        </div>
      </div>
    </div>
  );
}
