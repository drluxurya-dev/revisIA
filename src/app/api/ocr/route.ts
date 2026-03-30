import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "@/lib/env";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { imageBase64?: string };
    const imageBase64 = body?.imageBase64;
    
    if (!imageBase64) {
      return NextResponse.json(
        { error: "imageBase64 manquant" },
        { status: 400 }
      );
    }
    
    if (!env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY manquante côté serveur" },
        { status: 500 }
      );
    }

    const match = imageBase64.match(/^data:(.+);base64,(.*)$/);
    if (!match) {
      return NextResponse.json(
        { error: "Format imageBase64 invalide (data URL attendu)" },
        { status: 400 }
      );
    }
    
    const mimeType = match[1];
    const data = match[2];

    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    
    // CORRECTION 1 : Utilisation du suffixe "-latest" pour pointer vers la bonne version active
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

    const prompt =
      "Extrais le texte de ce cours manuscrit, corrige les fautes, et formate-le proprement en Markdown avec des titres et des listes. " +
      "Réponds uniquement avec du Markdown, sans explications.";

    // CORRECTION 2 : Le prompt est passé directement comme une chaîne de caractères (string)
    const result = await model.generateContent([
      prompt,
      { inlineData: { mimeType, data } },
    ]);

    const text = result.response.text() || "";
    const markdown = text.trim();
    // Sécurité supplémentaire si aucun titre n'est trouvé
    const title = markdown.split("\n").find((l) => l.startsWith("# "))?.replace(/^#\s+/, "") || "Nouveau Cours";

    return NextResponse.json({ markdown, title });
  } catch (e) {
    console.error("Erreur Gemini OCR:", e); // Ajout d'un log pour voir l'erreur exacte dans le terminal
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Erreur OCR" },
      { status: 500 }
    );
  }
}