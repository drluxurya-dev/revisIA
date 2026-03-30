"use client";

import { useMemo, useState } from "react";
import { Loader2, SendHorizonal } from "lucide-react";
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

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "Salut ! Pose-moi une question sur ton cours. Je vais t’aider à raisonner pas à pas.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: ChatMsg = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          contextMarkdown,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        throw new Error(j?.error || "Erreur chat");
      }
      const j = (await res.json()) as { reply: string };
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "assistant", content: j.reply || "" },
      ]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            e instanceof Error
              ? `Erreur: ${e.message}`
              : "Erreur: impossible de répondre.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <header className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
        <h1 className="text-lg font-semibold">Tuteur IA</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Style socratique · basé sur tes cours (si disponibles).
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] rounded-3xl bg-indigo-600 px-4 py-3 text-sm text-white shadow-sm"
                : "mr-auto max-w-[85%] rounded-3xl bg-white px-4 py-3 text-sm text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50"
            }
          >
            {m.content}
          </div>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-16 z-40 mx-auto max-w-md px-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={1}
              placeholder="Pose ta question…"
              className="max-h-28 flex-1 resize-none rounded-2xl border border-transparent bg-transparent px-3 py-2 text-sm outline-none"
            />
            <button
              type="button"
              disabled={loading}
              onClick={() => void send()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              aria-label="Envoyer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <SendHorizonal className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

