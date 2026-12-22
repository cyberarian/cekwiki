import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const MODEL = "openai/gpt-oss-120b";
const VALID_LANGS = ["id", "en", "ar", "zh", "ja", "es", "fr", "ru"];

function getGroq() {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY not set");
  return new Groq({ apiKey: key });
}

async function groqJson(prompt: string): Promise<unknown> {
  const client = getGroq();
  const res = await client.chat.completions.create({
    model: MODEL,
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });
  return JSON.parse(res.choices[0]?.message?.content || "{}");
}

function fallbackKeywords(text: string): string[] {
  const capitalized = text.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g) || [];
  const dates = text.match(/\b\d{4}\b/g) || [];
  return Array.from(new Set([...capitalized, ...dates])).slice(0, 5);
}

async function extractKeywords(text: string): Promise<string[]> {
  try {
    const data = await groqJson(
      `Extract key entities and search terms from the following text.

Guidelines:
1. Focus on proper nouns, specific names, locations, organizations
2. Extract terms most likely to match Wikipedia page titles
3. Prioritize complete, precise terms
4. Avoid generic or common words
5. Consider context and significance
6. Correct typos and grammatical errors

Text: ${text}

Return JSON format:
{
  "keywords": ["Exact search term 1", "Exact search term 2"]
}`
    );
    const d = data as { keywords?: unknown } | null;
    const kw = d?.keywords;
    if (Array.isArray(kw) && kw.length) return kw.map(String);
  } catch {
    // fall through
  }
  return fallbackKeywords(text);
}

async function correctTypos(text: string): Promise<string> {
  try {
    const data = await groqJson(
      `Correct any spelling and grammatical errors in the following text while preserving its meaning.

Text: ${text}

Rules:
1. Maintain the original meaning
2. Fix spelling errors
3. Correct grammar mistakes
4. Keep proper nouns unchanged
5. Return the corrected text only

Return JSON format:
{
  "corrected_text": "The corrected version of the text"
}`
    );
    const d = data as { corrected_text?: unknown } | null;
    return typeof d?.corrected_text === "string" ? d.corrected_text : text;
  } catch {
    return text;
  }
}

type WikiPage = {
  title: string;
  content: string;
  url: string;
  summary: string;
};

async function fetchWikipedia(keyword: string, lang: string): Promise<WikiPage | null> {
  const base = `https://${lang}.wikipedia.org`;
  const searchUrl = `${base}/w/api.php?action=opensearch&search=${encodeURIComponent(
    keyword
  )}&limit=1&namespace=0&format=json&origin=*`;
  const sRes = await fetch(searchUrl);
  const sJson = (await sRes.json()) as unknown[];
  const title = (sJson?.[1] as string[] | undefined)?.[0];
  if (!title) return null;

  const contentUrl = `${base}/w/api.php?action=query&prop=extracts|info&explaintext=1&inprop=url&titles=${encodeURIComponent(
    title
  )}&format=json&origin=*`;
  const cRes = await fetch(contentUrl);
  const cJson = (await cRes.json()) as {
    query?: { pages?: Record<string, { missing?: boolean; extract?: string; fullurl?: string; title?: string }> };
  };
  const pages = cJson?.query?.pages;
  const page = pages ? Object.values(pages)[0] : null;
  if (!page || page.missing) return null;
  const extract = page.extract || "";
  const url = page.fullurl || `${base}/wiki/${encodeURIComponent(title)}`;

  let summary = "";
  try {
    const sumRes = await fetch(`${base}/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
    const sumJson = (await sumRes.json()) as { extract?: string };
    summary = sumJson?.extract || extract.slice(0, 300);
  } catch {
    summary = extract.slice(0, 300);
  }
  return {
    title: page.title || title,
    content: extract.slice(0, 5000),
    url,
    summary,
  };
}

async function findBestWikipediaPage(keywords: string[], lang: string): Promise<WikiPage | null> {
  for (const kw of keywords) {
    const page = await fetchWikipedia(kw, lang);
    if (page) return page;
  }
  return null;
}

type ExtractedClaim = { claim: string; topic?: string };

async function extractClaims(text: string): Promise<{ claims: ExtractedClaim[] }> {
  try {
    const data = await groqJson(
      `Extract specific, verifiable factual claims from the following text.

Rules:
1. Extract claims that are:
   - Objectively verifiable
   - Specific and precise
   - Not subjective opinions
   - Related to names, events, locations, or statistical facts

2. Format each claim with a clear topic and statement

Text: ${text}

Return JSON in this format:
{
  "claims": [
    { "claim": "Exact verifiable statement", "topic": "Main subject of the claim" }
  ]
}`
    );
    const d = data as { claims?: unknown } | null;
    if (d?.claims && Array.isArray(d.claims)) {
      return {
        claims: d.claims
          .filter((c): c is { claim: string; topic?: string } => typeof (c as { claim?: unknown })?.claim === "string")
          .map((c) => ({ claim: c.claim, topic: c.topic })),
      };
    }
  } catch {
    // fall through
  }
  return { claims: [] };
}

type Verification = {
  status?: string;
  justification?: string;
  relevant_wiki_quote?: string;
  source_url?: string;
};

async function verifyClaim(claim: string, wiki: WikiPage | null): Promise<Verification> {
  if (!wiki) {
    return { status: "error", justification: "No Wikipedia reference found", source_url: "N/A" };
  }
  try {
    const data = await groqJson(
      `Verify the following claim against the Wikipedia content.

Claim: "${claim}"

Wikipedia Article: ${wiki.title}
Wikipedia Summary: ${wiki.summary}
Wikipedia Content: ${wiki.content}

Determine if the claim is:
- Accurate: Fully supported by Wikipedia
- Inaccurate: Contradicted by Wikipedia
- Subjective: Cannot be definitively verified

Respond in JSON format:
{
  "status": "accurate/inaccurate/subjective",
  "justification": "Detailed explanation with specific references",
  "relevant_wiki_quote": "Relevant quote from Wikipedia",
  "source_url": "${wiki.url}"
}`
    );
    return (data as Verification) || {};
  } catch {
    return { status: "error", justification: "Processing verification failed", source_url: wiki.url };
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { text?: unknown; language?: unknown };
    const text: string = typeof body?.text === "string" ? body.text : "";
    const language: string = (typeof body?.language === "string" ? body.language : "id").toLowerCase();
    const lang = VALID_LANGS.includes(language) ? language : "id";

    if (!text.trim()) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words > 40000) {
      return NextResponse.json({ error: "Text exceeds 40,000 word limit" }, { status: 400 });
    }

    const correctedText = await correctTypos(text);
    const keywords = await extractKeywords(correctedText);
    const wiki = await findBestWikipediaPage(keywords, lang);
    const claimsData = await extractClaims(correctedText);

    const claims = claimsData.claims || [];
    let accurate = 0;
    const results = [];
    for (const c of claims) {
      const claimKeywords = await extractKeywords(c.claim);
      const claimWiki = (await findBestWikipediaPage(claimKeywords, lang)) || wiki;
      const r = await verifyClaim(c.claim, claimWiki);
      if (r?.status === "accurate") accurate += 1;
      results.push({
        claim: c.claim,
        topic: c.topic,
        status: r?.status || "subjective",
        justification: r?.justification || "",
        relevant_wiki_quote: r?.relevant_wiki_quote || "",
        source_url: r?.source_url || claimWiki?.url || wiki?.url,
      });
    }
    const score = claims.length ? (accurate / claims.length) * 100 : 0;

    return NextResponse.json({
      correctedText,
      keywords,
      wiki,
      claims: results,
      credibilityScore: score,
      accurate,
      total: claims.length,
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
