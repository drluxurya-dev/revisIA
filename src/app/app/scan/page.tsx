"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Webcam from "react-webcam";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { Loader2, RotateCcw, Save, Upload } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function ScanPage() {
  const webcamRef = useRef<Webcam>(null);
  const { subjects, addNote } = useAppStore();
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "maths");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string>("");
  const [title, setTitle] = useState<string>("Cours scanné");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const videoConstraints = useMemo(
    () => ({
      facingMode: "environment" as const,
      width: 720,
      height: 1280,
    }),
    []
  );

  const capture = useCallback(async () => {
    setError(null);
    setSaved(false);
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) {
      setError("Impossible de capturer l'image (autorisation caméra ?).");
      return;
    }
    setImageDataUrl(imageSrc);
  }, []);

  async function runOcr(dataUrl: string) {
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: dataUrl }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        throw new Error(j?.error || "Erreur OCR");
      }
      const j = (await res.json()) as { markdown: string; title?: string };
      setMarkdown(j.markdown || "");
      if (j.title) setTitle(j.title);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur OCR");
    } finally {
      setLoading(false);
    }
  }

  async function onPickFile(file: File) {
    setError(null);
    setSaved(false);
    const dataUrl = await fileToBase64(file);
    setImageDataUrl(dataUrl);
  }

  async function saveToSupabase() {
    setSaving(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth.user?.id;

      const noteId = crypto.randomUUID();
      const now = new Date().toISOString();

      if (userId) {
        await supabase.from("notes").insert({
          id: noteId,
          user_id: userId,
          subject_id: subjectId,
          title,
          markdown,
          created_at: now,
        });
      }

      addNote({
        id: noteId,
        subjectId,
        title,
        markdown,
        createdAt: now,
      });
      setSaved(true);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Erreur lors de la sauvegarde (Supabase)."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Scanner</h1>
        <Link
          href="/app"
          className="text-sm font-semibold text-indigo-600 dark:text-indigo-400"
        >
          Retour
        </Link>
      </div>

      {/* Desktop: two-column layout */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Left column: capture + extract */}
        <div className="flex flex-col gap-4">
          <section className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
            <p className="text-sm font-semibold">1) Prendre une photo</p>
            <div className="mt-3 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900">
              {imageDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageDataUrl}
                  alt="Capture"
                  className="h-72 w-full object-cover"
                />
              ) : (
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  className="h-72 w-full object-cover"
                  videoConstraints={videoConstraints}
                />
              )}
            </div>

            <div className="mt-3 flex gap-3">
              <button
                onClick={capture}
                className="inline-flex flex-1 items-center justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
                type="button"
              >
                Capturer
              </button>
              <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900">
                <Upload className="h-4 w-4" />
                Importer
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.currentTarget.files?.[0];
                    if (f) void onPickFile(f);
                  }}
                />
              </label>
            </div>

            {imageDataUrl && (
              <button
                type="button"
                onClick={() => {
                  setImageDataUrl(null);
                  setMarkdown("");
                  setTitle("Cours scanné");
                  setError(null);
                  setSaved(false);
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
              >
                <RotateCcw className="h-4 w-4" />
                Recommencer
              </button>
            )}
          </section>

          <section className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
            <p className="text-sm font-semibold">2) Extraire & structurer</p>
            <div className="mt-3 flex gap-3">
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="h-11 flex-1 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-slate-950"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!imageDataUrl || loading}
                onClick={() => imageDataUrl && void runOcr(imageDataUrl)}
                className="inline-flex w-40 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                OCR IA
              </button>
            </div>

            {error ? (
              <p className="mt-3 rounded-2xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-200">
                {error}
              </p>
            ) : null}
          </section>
        </div>

        {/* Right column: edit + save */}
        <section className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
          <p className="text-sm font-semibold">3) Vérifier & éditer</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-3 h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-slate-950"
            placeholder="Titre"
          />
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            rows={10}
            className="mt-3 w-full resize-none rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:rows-[14]"
            placeholder="Le Markdown extrait apparaîtra ici…"
          />
          <div className="mt-3 rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Aperçu
            </p>
            <div className="prose prose-slate max-w-none text-sm dark:prose-invert">
              <ReactMarkdown>{markdown || "_Aucun contenu_"}</ReactMarkdown>
            </div>
          </div>

          <button
            type="button"
            disabled={!markdown || saving}
            onClick={() => void saveToSupabase()}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Sauvegarder
          </button>

          {saved ? (
            <p className="mt-3 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
              Sauvegardé. Tu peux retrouver ce cours dans "Cours".
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
