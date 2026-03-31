"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, MessageCircle, User, Library } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/app", label: "Accueil", icon: Home },
  { href: "/app/cours", label: "Cours", icon: BookOpen },
  { href: "/library", label: "Bibliothèque", icon: Library },
  { href: "/app/tuteur", label: "Tuteur", icon: MessageCircle },
  { href: "/app/profil", label: "Profil", icon: User },
] as const;

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground md:flex-row font-sans selection:bg-foreground selection:text-background">
      
      {/* Navigation Mobile (Bottom) & Desktop (Sidebar) */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur md:sticky md:top-0 md:h-dvh md:w-64 md:border-r md:border-t-0 md:pt-12 md:bg-background">
        
        <div className="hidden md:block mb-12 px-8">
          <Link href="/" className="font-serif text-3xl tracking-tight">
            Revis<span className="font-bold">IA</span>
          </Link>
        </div>

        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-2 md:max-w-none md:flex-col md:items-stretch md:justify-start md:gap-2 md:px-4">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/app" && pathname?.startsWith(item.href));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-xs md:flex-row md:px-4 md:py-4 md:text-sm md:gap-4 transition-all",
                  active
                  ? "text-background bg-foreground font-bold md:shadow-md"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground md:font-medium"
                )}
              >
                <Icon className="h-5 w-5 md:h-5 md:w-5" />
                <span className="font-medium md:font-semibold tracking-wide">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main content area */}
      <main className="flex-1 px-4 pt-5 pb-24 md:p-8 md:pb-8 max-w-7xl mx-auto w-full overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
