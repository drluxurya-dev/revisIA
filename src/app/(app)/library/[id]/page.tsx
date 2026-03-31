"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, ScanLine } from "lucide-react";

export default function BookDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  
  // Placeholder data
  const pages = [
    { id: "1", page_number: 1, text: "Extrait page 1..." },
    { id: "2", page_number: 2, text: "Extrait page 2..." },
  ];

  return (
    <div className="flex flex-col gap-8 pb-24">
      <header className="flex flex-col gap-6">
        <Link href="/library" className="w-fit p-2 -ml-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="font-serif text-4xl leading-tight mb-2">L'Art de la Guerre</h1>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Sun Tzu</p>
        </div>
        <p className="text-sm leading-relaxed text-foreground border-l-2 border-primary pl-4">
          Un traité de stratégie militaire ancien, fondamental pour la compréhension des conflits.
        </p>
      </header>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl">Pages numérisées</h2>
          <span className="text-xs font-semibold px-2 py-1 bg-muted">{pages.length} PAGES</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {pages.map((p) => (
            <div key={p.id} className="border border-border p-4 hover:border-primary transition-colors cursor-pointer group">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Page {p.page_number}</div>
              <p className="font-serif text-sm line-clamp-3 text-foreground group-hover:text-primary transition-colors">
                {p.text}
              </p>
            </div>
          ))}
          
          {pages.length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground border border-dashed border-border">
              Aucune page scannée pour le moment.
            </div>
          )}
        </div>
      </section>

      {/* Floating Action Button for Scanning */}
      <div className="fixed bottom-24 right-4 z-50 md:bottom-8 md:right-8">
        <Link
          href={`/library/${resolvedParams.id}/scan`}
          className="flex h-14 w-14 items-center justify-center bg-primary text-primary-foreground shadow-xl hover:scale-105 transition-transform rounded-2xl"
        >
          <ScanLine className="h-6 w-6" />
        </Link>
      </div>
    </div>
  );
}
