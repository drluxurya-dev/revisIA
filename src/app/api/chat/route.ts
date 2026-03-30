import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "@/lib/env";

export const runtime = "nodejs";

type InMsg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      messages?: InMsg[];
      contextMarkdown?: string;
    };
    const messages = body?.messages ?? [];
    const contextMarkdown = body?.contextMarkdown ?? "";

    if (!env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY manquante côté serveur" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const system =
      "Tu es un tuteur bienveillant. Réponds aux questions de l'élève en te basant sur ses cours. " +
      "Ne donne pas la réponse directement, utilise la méthode socratique pour le faire réfléchir. " +
      "Réponds en français, de façon claire et courte.";

    const transcript = messages
      .slice(-12)
      .map((m) => `${m.role === "user" ? "Élève" : "Tuteur"}: ${m.content}`)
      .join("\n");

    const prompt =
      `${system}\n\n` +
      (contextMarkdown
        ? `Cours de l'élève (Markdown):\n${contextMarkdown}\n\n`
        : "Cours de l'élève: (aucun fourni)\n\n") +
      `Conversation:\n${transcript}\n\n` +
      "Tuteur: ";

    const result = await model.generateContent(prompt);
    const reply = (result.response.text() || "").trim();

    return NextResponse.json({ reply });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Erreur chat" },
      { status: 500 }
    );
  }
}

