"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { useAppStore } from "@/store/app-store";
import { useRouter, usePathname } from "next/navigation";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setUserProfile = useAppStore((state) => state.setUserProfile);
  const router = useRouter();
  const pathname = usePathname();
  const [init, setInit] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    
    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        // Fetch real profile data
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();

        if (profile) {
          setUserProfile({
            userDisplayName: profile.name || "",
            schoolLevel: profile.school_level || "",
            streakDays: profile.streak_days || 0,
            subjectIds: profile.subjects || [],
          });

          // Logic for forced onboarding
          // If user comes to /app or /library without a name, force them to profile
          if (!profile.name && pathname !== "/app/profil" && (pathname === "/app" || pathname === "/library")) {
            router.push("/app/profil?onboarding=true");
          }
        }
      } else {
        setUserProfile({
          userDisplayName: "",
          schoolLevel: "",
          streakDays: 0,
          subjectIds: [],
        });
      }
      setInit(true);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setUserProfile, pathname, router]);

  // Optionally block app rendering until auth is known, or just return children.
  // Rendering children allows fast load; auth shifts later. We'll return children.
  return <>{children}</>;
}
