"use client";

import { useState, useEffect } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { useAppStore } from "@/store/app-store";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { SCHOOL_LEVELS, AVAILABLE_SUBJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function ProfilPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isOnboarding = searchParams.get("onboarding") === "true";

  const { userDisplayName, schoolLevel, streakDays, subjects, setUserProfile } = useAppStore();
  
  const [name, setName] = useState(userDisplayName);
  const [level, setLevel] = useState(schoolLevel || SCHOOL_LEVELS[4]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  // Sync state when store updates (due to AuthProvider fetch)
  useEffect(() => {
    setName(userDisplayName);
    if (schoolLevel) setLevel(schoolLevel);
    setSelectedSubjects(subjects.map(s => s.id));
  }, [userDisplayName, schoolLevel, subjects]);

  const toggleSubject = (id: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  async function save() {
    if (!name.trim()) {
      setStatus("Veuillez entrer un prénom.");
      return;
    }
    
    setSaving(true);
    setStatus(null);
    try {
      setUserProfile({ userDisplayName: name, schoolLevel: level, subjectIds: selectedSubjects });

      const supabase = createSupabaseBrowserClient();
      const { data: auth, error } = await supabase.auth.getUser();
      
      if (error) throw error;
      
      const user = auth.user;
      if (user) {
        const { error: upsertError } = await supabase.from("profiles").upsert({
          id: user.id,
          name,
          school_level: level,
          streak_days: streakDays,
          subjects: selectedSubjects,
          updated_at: new Date().toISOString(),
        });
        
        if (upsertError) throw upsertError;
      }
      
      if (isOnboarding) {
        router.push("/app");
      } else {
        setStatus("Profil mis à jour avec succès.");
      }
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Erreur de sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.push("/login");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Erreur déconnexion.");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 md:py-12">
      
      <header className="rounded-2xl bg-card border border-border p-8 text-center flex flex-col items-center">
        <h1 className="font-serif text-3xl font-light">{isOnboarding ? "Bienvenue" : "Profil"}</h1>
        {isOnboarding ? (
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-[250px]">
            Pour configurer correctement votre assistant, veuillez nous en dire plus sur vous.
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest font-semibold">
            STREAK : <span className="text-foreground">{streakDays}</span> JOURS
          </p>
        )}
      </header>

      <section className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col gap-6">
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Prénom</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors"
              placeholder="Comment doit-on vous appeler ?"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Niveau Scolaire</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground outline-none transition-colors appearance-none cursor-pointer"
            >
              {SCHOOL_LEVELS.map(lvl => (
                <option key={lvl} value={lvl}>{lvl}</option>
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

        {status && (
          <div className="rounded-2xl bg-muted p-4 text-center">
            <p className="text-sm font-medium">{status}</p>
          </div>
        )}

        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="mt-4 flex w-full items-center justify-center rounded-2xl bg-foreground px-4 py-4 text-sm font-bold uppercase tracking-widest text-background hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : isOnboarding ? "Enregistrer & Démarrer" : "Enregistrer les modifications"}
        </button>

        {!isOnboarding && (
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex w-full items-center justify-center rounded-2xl border border-border bg-transparent px-4 py-4 text-sm font-bold uppercase tracking-widest text-foreground hover:bg-muted transition-colors"
          >
            Déconnexion
          </button>
        )}
      </section>

      {isOnboarding && (
        <button 
          onClick={() => void signOut()}
          className="text-center text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 cursor-pointer"
        >
          Annuler et se déconnecter
        </button>
      )}
    </div>
  );
}
