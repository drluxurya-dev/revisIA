"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Upload, Loader2, FileText } from "lucide-react";
import Link from "next/link";

export default function ScanPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"capture" | "processing" | "result">("capture");
  const [extractedText, setExtractedText] = useState("");

  const handleCapture = () => {
    // Simulation: file capture -> OCR API call -> result
    setStep("processing");
    setLoading(true);
    
    setTimeout(() => {
      // Mocking OCR result
      const text = "Le texte extrait par l'API OCR s'affichera ici avec le maintien absolu du style monographique. Chaque ligne est analysée et enregistrée.";
      setExtractedText(text);
      setStep("result");
      setLoading(false);
    }, 2500);
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      router.push(`/library/${resolvedParams.id}`);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-[80vh] pb-20">
      <header className="flex items-center gap-4 mb-8">
        <Link href={`/library/${resolvedParams.id}`} className="p-2 -ml-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h1 className="font-serif text-2xl tracking-tight">Numériser une page</h1>
      </header>

      {step === "capture" && (
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="w-full aspect-[3/4] border-2 border-dashed border-border bg-muted flex items-center justify-center relative cursor-pointer hover:border-primary transition-colors" onClick={handleCapture}>
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Camera className="h-10 w-10" />
              <span className="text-sm font-semibold uppercase tracking-widest">Prendre une photo</span>
            </div>
            <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleCapture} />
          </div>
          <div className="flex items-center gap-4 w-full">
            <div className="h-px bg-border flex-1" />
            <span className="text-xs text-muted-foreground uppercase">Ou importer</span>
            <div className="h-px bg-border flex-1" />
          </div>
          <button className="flex w-full items-center justify-center gap-3 border border-border py-4 text-sm font-semibold uppercase hover:bg-muted transition-colors" onClick={handleCapture}>
            <Upload className="h-4 w-4" /> Import Galerie
          </button>
        </div>
      )}

      {step === "processing" && (
        <div className="flex-1 flex flex-col items-center justify-center gap-8 animate-in fade-in">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <div className="text-center space-y-2">
            <h2 className="font-serif text-xl">Analyse OCR en cours</h2>
            <p className="text-sm text-muted-foreground">Extraction du texte de l'image...</p>
          </div>
        </div>
      )}

      {step === "result" && (
        <div className="flex-1 flex flex-col gap-6 animate-in slide-in-from-bottom-4">
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="font-serif text-xl">Texte Extrait</h2>
          </div>
          <textarea
            value={extractedText}
            onChange={(e) => setExtractedText(e.target.value)}
            className="flex-1 w-full resize-none bg-transparent border border-border p-4 text-sm leading-relaxed outline-none focus:border-primary font-serif selection:bg-primary selection:text-primary-foreground"
            rows={12}
          />
          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            {loading ? "Sauvegarde..." : "Enregistrer la page"}
          </button>
        </div>
      )}
    </div>
  );
}
