import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { GoogleGenAI } from "@google/genai";

const ANALYSIS_PROMPT = `Analyze this image and provide:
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const image = body?.image; // base64 (no data uri prefix)
    const mimeType: string = typeof body?.mimeType === "string" ? body.mimeType : "image/jpeg";
    const model: string = typeof body?.model === "string" ? body.model : "qwen/qwen3.8-27b";

    if (typeof image !== "string" || !image) return NextResponse.json({ error: "image required" }, { status: 400 });

    if (model === "gemini-helium") {
      const key = process.env.GEMINI_API_KEY;
      if (!key) return NextResponse.json({ error: "GEMINI_API_KEY not set" }, { status: 500 });
      const ai = new GoogleGenAI({ apiKey: key });
      const res = await ai.models.generateContent({
        model: "gemini-helium",
        contents: [
          { role: "user", parts: [{ text: ANALYSIS_PROMPT }, { inlineData: { mimeType, data: image } }] },
        ],
        config: { temperature: 0.2, topP: 0.95, topK: 40, maxOutputTokens: 8192 },
      });
      const text = (res as { text?: string })?.text || "";
      return NextResponse.json(parseJson(text));
    }

    const key = process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: "GROQ_API_KEY not set" }, { status: 500 });
    const client = new Groq({ apiKey: key });
    const dataUri = `data:${mimeType};base64,${image}`;
    const res = await client.chat.completions.create({
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: ANALYSIS_PROMPT },
            { type: "image_url", image_url: { url: dataUri } },
          ],
        },
      ],
      max_completion_tokens: 2000,
      temperature: 0.2,
    });
    return NextResponse.json(parseJson(res.choices[0]?.message?.content || ""));
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
