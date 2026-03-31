"use client";

import { useMemo, useState, useEffect } from "react";
import { Loader2, SendHorizonal, Bot } from "lucide-react";
import { useAppStore } from "@/store/app-store";

type ChatMsg = { id: string; role: "user" | "assistant"; content: string };

export default function TuteurPage() {
  const { notes } = useAppStore();
  const contextMarkdown = useMemo(() => {
    const latest = notes.slice(0, 3);
    if (latest.length === 0) return "";
    return latest
      .map((n) => `# ${n.title}\n\n${n.markdown}`)
      .join("\n\n---\n\n");
  }, [notes]);

  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setMessages([
      {
        id: Math.random().toString(36).substring(2),
        role: "assistant",
        content: "Salut ! Pose-moi une question sur ton cours. Je vais t’aider à raisonner pas à pas.",
      },
    ]);
    setIsMounted(true);
  }, []);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    
    setInput("");
    const userMsg: ChatMsg = {
      id: Math.random().toString(36).substring(2),
      role: "user",
      content: text,
    };
    
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);
    
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          contextMarkdown,
        }),
      });
      
      if (!res.ok) {
        throw new Error("Erreur de connexion");
      }
      
      const j = (await res.json()) as { reply: string };
      setMessages((m) => [
        ...m,
        { id: Math.random().toString(36).substring(2), role: "assistant", content: j.reply || "" },
      ]);
      
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          id: Math.random().toString(36).substring(2),
          role: "assistant",
          content: "L'IA semble déconnectée temporairement.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!isMounted) return null;

  return (
    <div className="relative mx-auto flex h-full min-h-[80vh] max-w-4xl flex-col gap-6 md:pb-24">
      <header className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-none flex flex-col items-center justify-center text-center">
        <div className="h-12 w-12 md:h-16 md:w-16 rounded-full bg-muted flex items-center justify-center mb-4 border border-border">
          <Bot className="h-6 w-6 md:h-8 md:w-8 text-foreground" />
        </div>
        <h1 className="font-serif text-2xl md:text-3xl font-light">L'Intelligence Artificielle</h1>
        <p className="mt-2 text-xs md:text-sm uppercase tracking-widest text-muted-foreground w-full max-w-[300px] md:max-w-max">
          Méthode socratique. Assistée par vos propres données.
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-4 pb-32 md:pb-0">
        {messages.map((m) => (
          <div
            key={m.id}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] md:max-w-[70%] rounded-3xl rounded-tr-sm bg-foreground px-5 py-4 text-sm md:text-base text-background"
                : "mr-auto max-w-[85%] md:max-w-[70%] rounded-3xl rounded-tl-sm border border-border bg-card px-5 py-4 text-sm md:text-base text-foreground"
            }
          >
            {m.content}
          </div>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-20 z-40 mx-auto w-full px-4 md:px-0 md:static md:w-full md:mt-4">
        <div className="rounded-3xl border border-border bg-background/80 backdrop-blur-md p-2 shadow-2xl md:shadow-none">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              rows={1}
              placeholder="Écrivez votre question…"
              className="max-h-28 flex-1 resize-none bg-transparent px-4 py-3 md:py-4 text-sm md:text-base outline-none placeholder:text-muted-foreground font-sans disabled:opacity-50"
              disabled={loading}
            />
            <button
              type="button"
              disabled={loading}
              onClick={() => void send()}
              className="inline-flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-2xl bg-foreground text-background transition-transform hover:scale-95 disabled:opacity-50"
              aria-label="Envoyer"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 md:h-6 md:w-6 animate-spin" />
              ) : (
                <SendHorizonal className="h-5 w-5 md:h-6 md:w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
