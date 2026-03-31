"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewBookPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isPublic, setIsPublic] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder for Supabase insert
    setTimeout(() => {
      setLoading(false);
      router.push("/library");
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-8 pb-20">
      <header className="flex items-center gap-4">
        <Link href="/library" className="p-2 -ml-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h1 className="font-serif text-3xl tracking-tight">Nouvelle Archive</h1>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Titre de l'œuvre</label>
          <input
            required
            type="text"
            placeholder="L'Intitulé du document"
            className="border-b border-border bg-transparent py-4 text-xl outline-none focus:border-primary font-serif transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Auteur / Source</label>
          <input
            required
            type="text"
            placeholder="Nom de l'auteur"
            className="border-b border-border bg-transparent py-4 text-base outline-none focus:border-primary transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Description (Optionnel)</label>
          <textarea
            placeholder="Contexte de cette archive..."
            rows={4}
            className="border border-border bg-transparent p-4 text-sm outline-none focus:border-primary transition-colors resize-none rounded-2xl"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-border">
          <div>
            <p className="font-medium text-sm">Rendre publique</p>
            <p className="text-xs text-muted-foreground mt-1">Visible par toute la communauté.</p>
          </div>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            className={`relative inline-flex h-6 w-11 items-center rounded-2xl transition-colors focus:outline-none ${
              isPublic ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform bg-background transition-transform rounded-2xl ${
                isPublic ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50 rounded-none"
        >
          {loading ? "Création..." : "Créer l'archive"}
        </button>
      </form>
    </div>
  );
}
