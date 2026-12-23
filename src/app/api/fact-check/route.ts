import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import OpenAI from "openai";

const GROQ_MODEL = "openai/gpt-oss-120b";
const OPENAI_MODEL = "gpt-6-luna";
const VALID_LANGS = ["id", "en", "ar", "zh", "ja", "es", "fr", "ru"];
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

type LlmError = Error & { code?: string; status?: number };

/** Errors the UI must surface (rate limit / bad or missing key) instead of swallowing. */
function isFatalLlmError(e: unknown): boolean {
  const code = (e as { code?: string })?.code;
  return code === "rate_limited" || code === "invalid_key" || code === "key_missing";
}

function fatal(code: string, status: number, message: string): LlmError {
  const err = new Error(message) as LlmError;
  err.code = code;
  err.status = status;
  return err;
}

/** Maps provider HTTP errors to the codes the UI localizes. */
function mapProviderError(e: unknown, keyName: string): LlmError {
  const status = (e as { status?: number })?.status;
  const detail = e instanceof Error ? e.message : "Provider error";
  if (status === 429) return fatal("rate_limited", 429, "Rate limit exceeded");
  if (status === 401 || status === 403) return fatal("invalid_key", 401, `Invalid ${keyName}`);
  if (status === 400 && /api.?key/i.test(detail)) return fatal("invalid_key", 401, `Invalid ${keyName}`);
  return fatal("server_error", 502, detail);
}

type LlmJson = (prompt: string) => Promise<unknown>;

/**
 * JSON-producing LLM caller for the selected provider.
 * A user-supplied key (from the request) takes precedence over the server key.
 */
function makeLlm(provider: string, userKey: string): LlmJson {
  return async (prompt: string): Promise<unknown> => {
    if (provider === "openai") {
      const key = userKey || process.env.OPENAI_API_KEY;
      if (!key) throw fatal("key_missing", 503, "No OpenAI API key available");
      try {
        const client = new OpenAI({ apiKey: key });
        const res = await client.chat.completions.create({
          model: OPENAI_MODEL,
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" },
          temperature: 0.2,
        });
        return JSON.parse(res.choices[0]?.message?.content || "{}");
      } catch (e) {
        if (isFatalLlmError(e)) throw e;
        throw mapProviderError(e, "OpenAI API key");
      }
    }

    const key = userKey || process.env.GROQ_API_KEY;
    if (!key) throw fatal("key_missing", 503, "No Groq API key available");
    try {
      const client = new Groq({ apiKey: key });
      const res = await client.chat.completions.create({
        model: GROQ_MODEL,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.2,
      });
      return JSON.parse(res.choices[0]?.message?.content || "{}");
    } catch (e) {
      if (isFatalLlmError(e)) throw e;
      throw mapProviderError(e, "Groq API key");
    }
  };
}

function fallbackKeywords(text: string): string[] {
  const capitalized = text.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g) || [];
  const dates = text.match(/\b\d{4}\b/g) || [];
  return Array.from(new Set([...capitalized, ...dates])).slice(0, 5);
}

async function extractKeywords(llm: LlmJson, text: string, lang: string): Promise<string[]> {
  try {
    const data = await llm(
      `Extract key entities and search terms from the following text.

Guidelines:
1. Focus on proper nouns, specific names, locations, organizations
2. Extract terms most likely to match Wikipedia page titles
3. Prioritize complete, precise terms
4. Avoid generic or common words
5. Consider context and significance
6. Correct typos and grammatical errors
7. Return each term as an exact article title from the ${LANG_NAMES[lang]} edition of Wikipedia — translate the term into that language when needed (e.g. for the Chinese edition, "Jakarta" must be "雅加达", not "Jakarta")

Text: ${text}

Return JSON format:
{
  "keywords": ["Exact search term 1", "Exact search term 2"]
}`
    );
    const d = data as { keywords?: unknown } | null;
    const kw = d?.keywords;
    if (Array.isArray(kw) && kw.length) return kw.map(String);
  } catch (e) {
    if (isFatalLlmError(e)) throw e;
    // fall through
  }
  return fallbackKeywords(text);
}

async function correctTypos(llm: LlmJson, text: string): Promise<string> {
  try {
    const data = await llm(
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
  } catch (e) {
    if (isFatalLlmError(e)) throw e;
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
  try {
    const base = `https://${lang}.wikipedia.org`;
    const searchUrl = `${base}/w/api.php?action=opensearch&search=${encodeURIComponent(
      keyword
    )}&limit=1&namespace=0&format=json&origin=*`;
    const sRes = await fetch(searchUrl);
    const sJson = (await sRes.json()) as unknown[];
    const title = (sJson?.[1] as string[] | undefined)?.[0];
    if (!title) return null;

    // redirects=1: many titles (e.g. "Jakarta" on id.wikipedia) are redirect
    // stubs whose extract is empty unless the target is followed.
    // pageprops+ppprop flags disambiguation pages, which describe no single
    // topic (e.g. "Jakarta" on zh.wikipedia) — skip them so the next keyword is tried.
    const contentUrl = `${base}/w/api.php?action=query&prop=extracts|info|pageprops&explaintext=1&inprop=url&ppprop=disambiguation&redirects=1&titles=${encodeURIComponent(
      title
    )}&format=json&origin=*`;
    const cRes = await fetch(contentUrl);
    const cJson = (await cRes.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            missing?: boolean;
            extract?: string;
            fullurl?: string;
            title?: string;
            pageprops?: { disambiguation?: string };
          }
        >;
      };
    };
    const pages = cJson?.query?.pages;
    const page = pages ? Object.values(pages)[0] : null;
    if (!page || page.missing) return null;
    if (page.pageprops?.disambiguation !== undefined) return null;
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
  } catch {
    // Wikipedia unreachable or rate-limiting (the action API answers with
    // plain text when throttled) — degrade to "no reference" instead of a 500.
    return null;
  }
}

async function findBestWikipediaPage(keywords: string[], lang: string): Promise<WikiPage | null> {
  for (const kw of keywords) {
    const page = await fetchWikipedia(kw, lang);
    if (page) return page;
  }
  return null;
}

type ExtractedClaim = { claim: string; topic?: string };

async function extractClaims(llm: LlmJson, text: string): Promise<{ claims: ExtractedClaim[] }> {
  try {
    const data = await llm(
      `Extract specific, verifiable factual claims from the following text.

Rules:
1. Extract claims that are:
   - Objectively verifiable
   - Specific and precise
   - Not subjective opinions
   - Related to names, events, locations, or statistical facts

2. Keep every claim in the same language as the input text — never translate

3. Format each claim with a clear topic and statement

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
  } catch (e) {
    if (isFatalLlmError(e)) throw e;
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

/** Fallback justifications the API generates itself (the UI toggle is EN/ID). */
const FALLBACK_JUSTIFICATION: Record<string, { noRef: string; failed: string }> = {
  en: { noRef: "No Wikipedia reference found", failed: "Processing verification failed" },
  id: { noRef: "Referensi Wikipedia tidak ditemukan", failed: "Verifikasi gagal diproses" },
};

async function verifyClaim(llm: LlmJson, claim: string, wiki: WikiPage | null, uiLang: string): Promise<Verification> {
  const fallback = FALLBACK_JUSTIFICATION[uiLang] ?? FALLBACK_JUSTIFICATION.en;
  if (!wiki) {
    return { status: "error", justification: fallback.noRef };
  }
  try {
    const data = await llm(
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
  "justification": "Detailed explanation with specific references, written in ${LANG_NAMES[uiLang]}",
  "relevant_wiki_quote": "A verbatim quote copied exactly from the Wikipedia content above, never paraphrased",
  "source_url": "${wiki.url}"
}`
    );
    return (data as Verification) || {};
  } catch (e) {
    if (isFatalLlmError(e)) throw e;
    return { status: "error", justification: fallback.failed, source_url: wiki.url };
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      text?: unknown;
      language?: unknown;
      uiLanguage?: unknown;
      provider?: unknown;
      apiKey?: unknown;
    };
    const text: string = typeof body?.text === "string" ? body.text : "";
    const language: string = (typeof body?.language === "string" ? body.language : "id").toLowerCase();
    const lang = VALID_LANGS.includes(language) ? language : "id";
    const uiLanguage: string = (typeof body?.uiLanguage === "string" ? body.uiLanguage : "en").toLowerCase();
    const uiLang = VALID_LANGS.includes(uiLanguage) ? uiLanguage : "en";
    const provider = body?.provider === "openai" ? "openai" : "groq";
    const userKey = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";
    const llm = makeLlm(provider, userKey);

    if (!text.trim()) {
      return NextResponse.json({ error: "Text is required", code: "text_required" }, { status: 400 });
    }
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words > 40000) {
      return NextResponse.json({ error: "Text exceeds 40,000 word limit", code: "word_limit" }, { status: 400 });
    }

    const correctedText = await correctTypos(llm, text);
    const keywords = await extractKeywords(llm, correctedText, lang);
    const wiki = await findBestWikipediaPage(keywords, lang);
    const claimsData = await extractClaims(llm, correctedText);

    const claims = claimsData.claims || [];
    let accurate = 0;
    const results = [];
    for (const c of claims) {
      const claimKeywords = await extractKeywords(llm, c.claim, lang);
      const claimWiki = (await findBestWikipediaPage(claimKeywords, lang)) || wiki;
      const r = await verifyClaim(llm, c.claim, claimWiki, uiLang);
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
    const llmErr = e as LlmError;
    const code = llmErr?.code || "server_error";
    const status = llmErr?.status && llmErr.status >= 400 && llmErr.status < 600 ? llmErr.status : 500;
    const msg = e instanceof Error ? e.message : "Server error";
    return NextResponse.json({ error: msg, code }, { status });
  }
}
