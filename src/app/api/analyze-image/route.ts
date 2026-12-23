import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

const ANALYSIS_PROMPT_BASE = `Analyze this image and provide:
1. A detailed description
2. Key objects and elements identified
3. Any text visible in the image
4. Notable features or patterns
5. Potential context or setting

Respond ONLY with a valid JSON object using exactly these keys:
{
    "description": "A thorough, human-readable description of the image",
    "objects_identified": ["object1", "object2", "..."],
    "text_content": "Any text found in the image, or empty string if none",
    "notable_features": ["feature1", "feature2", "..."],
    "context": "The likely setting, purpose, or broader context of this image"
}
Do not include markdown fences or any text outside the JSON object.`;

const LANG_NAMES: Record<string, string> = {
  id: "Indonesian",
  en: "English",
  ar: "Arabic",
  zh: "Chinese",
  ja: "Japanese",
  es: "Spanish",
  fr: "French",
  ru: "Russian",
};

function analysisPrompt(uiLang: string): string {
  return (
    ANALYSIS_PROMPT_BASE +
    `\nWrite description, objects_identified, notable_features and context in ${LANG_NAMES[uiLang]}.` +
    `\nKeep text_content exactly as the text appears in the image — do not translate or correct it.`
  );
}

function parseJson(raw: string) {
  let text = raw.trim();
  if (text.includes("```")) {
    text = text.split("```json").pop()?.split("```")[0]?.trim() || text;
  }
  try {
    return JSON.parse(text);
  } catch {
    return {
      description: raw,
      objects_identified: [],
      text_content: "",
      notable_features: [],
      context: "",
    };
  }
}

/** HTTP status carried by a provider SDK error, if any. */
function providerErrorStatus(e: unknown): number | undefined {
  const err = e as { status?: number | string; code?: number | string };
  const v = err?.status ?? err?.code;
  if (typeof v === "number") return v;
  if (typeof v === "string" && /^\d+$/.test(v)) return Number(v);
  return undefined;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const image = body?.image; // base64 (no data uri prefix)
    const mimeType: string = typeof body?.mimeType === "string" ? body.mimeType : "image/jpeg";
    const model: string = typeof body?.model === "string" ? body.model : "qwen/qwen3.8-27b";
    const uiLanguage: string = (typeof body?.uiLanguage === "string" ? body.uiLanguage : "en").toLowerCase();
    const uiLang = LANG_NAMES[uiLanguage] ? uiLanguage : "en";
    const prompt = analysisPrompt(uiLang);
    const providerRaw: string =
      typeof body?.provider === "string" ? body.provider : model === "gemini-helium" ? "gemini" : "groq";
    const provider = providerRaw === "openai" || providerRaw === "gemini" ? providerRaw : "groq";
    // User-supplied key (from the browser) takes precedence over the server key.
    const userKey: string = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";
    const dataUri = `data:${mimeType};base64,${image}`;

    if (typeof image !== "string" || !image) return NextResponse.json({ error: "image required", code: "image_required" }, { status: 400 });

    if (provider === "gemini") {
      const key = userKey || process.env.GEMINI_API_KEY;
      if (!key) return NextResponse.json({ error: "No Google AI API key available", code: "key_missing" }, { status: 503 });
      const ai = new GoogleGenAI({ apiKey: key });
      const res = await ai.models.generateContent({
        model: "gemini-helium",
        contents: [
          { role: "user", parts: [{ text: prompt }, { inlineData: { mimeType, data: image } }] },
        ],
        config: { temperature: 0.2, topP: 0.95, topK: 40, maxOutputTokens: 8192 },
      });
      const text = (res as { text?: string })?.text || "";
      return NextResponse.json(parseJson(text));
    }

    if (provider === "openai") {
      const key = userKey || process.env.OPENAI_API_KEY;
      if (!key) return NextResponse.json({ error: "No OpenAI API key available", code: "key_missing" }, { status: 503 });
      const client = new OpenAI({ apiKey: key });
      const res = await client.chat.completions.create({
        model: "gpt-6-luna",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: dataUri } },
            ],
          },
        ],
        max_completion_tokens: 2000,
        temperature: 0.2,
      });
      return NextResponse.json(parseJson(res.choices[0]?.message?.content || ""));
    }

    const key = userKey || process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: "No Groq API key available", code: "key_missing" }, { status: 503 });
    const client = new Groq({ apiKey: key });
    const res = await client.chat.completions.create({
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: dataUri } },
          ],
        },
      ],
      max_completion_tokens: 2000,
      temperature: 0.2,
    });
    return NextResponse.json(parseJson(res.choices[0]?.message?.content || ""));
  } catch (e: unknown) {
    const status = providerErrorStatus(e);
    const msg = e instanceof Error ? e.message : "Server error";
    if (status === 429) return NextResponse.json({ error: "Rate limit exceeded", code: "rate_limited" }, { status: 429 });
    if (status === 401 || status === 403) return NextResponse.json({ error: "Invalid API key", code: "invalid_key" }, { status: 401 });
    return NextResponse.json({ error: msg, code: "server_error" }, { status: 500 });
  }
}
