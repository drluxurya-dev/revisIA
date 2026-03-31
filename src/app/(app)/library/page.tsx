"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, Book } from "lucide-react";

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<"public" | "my-books">("public");
  const [searchQuery, setSearchQuery] = useState("");

  // Placeholder data - in a real app, fetch from Supabase
  const books = [
    { id: "1", title: "L'Art de la Guerre", author: "Sun Tzu", is_public: true, user_id: "other" },
    { id: "2", title: "Mes Notes de Physique", author: "Moi", is_public: false, user_id: "me" },
  ];

  const filteredBooks = books.filter(b => 
    (activeTab === "public" ? b.is_public : b.user_id === "me") &&
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 pb-20">
      <header className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-4xl tracking-tight text-primary">Bibliothèque</h1>
          <Link
            href="/library/new"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-2xl hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-5 w-5" />
          </Link>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Rechercher une archive..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-4 text-sm outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab("public")}
            className={`flex-1 pb-4 text-sm font-semibold tracking-wider uppercase transition-colors ${
              activeTab === "public" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
            }`}
          >
            Savoir Public
          </button>
          <button
            onClick={() => setActiveTab("my-books")}
            className={`flex-1 pb-4 text-sm font-semibold tracking-wider uppercase transition-colors ${
              activeTab === "my-books" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
            }`}
          >
            Mes Archives
          </button>
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <Link
              key={book.id}
              href={`/library/${book.id}`}
              className="group flex flex-col gap-4 rounded-2xl border border-transparent transition-all hover:border-border"
            >
              <div className="aspect-[3/4] w-full bg-surface-container-low flex items-center justify-center overflow-hidden border border-border/50">
                <Book className="h-8 w-8 text-muted-foreground opacity-50" />
              </div>
              <div className="px-1">
                <h3 className="font-serif text-lg leading-tight group-hover:underline underline-offset-4">{book.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-widest">{book.author}</p>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-2 py-20 text-center font-serif text-muted-foreground">
            Le vide absolu. Aucune archive trouvée.
          </div>
        )}
      </div>
    </div>
  );
}
