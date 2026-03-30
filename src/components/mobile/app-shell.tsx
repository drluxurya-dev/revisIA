"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/app", label: "Accueil", icon: Home },
  { href: "/app/cours", label: "Cours", icon: BookOpen },
  { href: "/app/tuteur", label: "Tuteur", icon: MessageCircle },
  { href: "/app/profil", label: "Profil", icon: User },
] as const;

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-50">
      <main className="flex-1 px-4 pb-24 pt-5">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-2">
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
                  "flex w-20 flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs transition-colors",
                  active
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

