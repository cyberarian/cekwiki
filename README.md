# CekWiki

**English** | [Bahasa Indonesia](#bahasa-indonesia)

A Next.js app that verifies facts with AI + Wikipedia and analyzes images with multimodal AI.

## Screenshots

### Home

![Home page](./screenshots/home.png)

### Fact Checker

![Fact Checker page](./screenshots/fact-checker.png)

### Image Analyzer

![Image Analyzer page](./screenshots/image-analyzer.png)

### About

![About page](./screenshots/about.png)

## Features

- **Fact Checker**: paste text, pick one of 8 Wikipedia languages, and verify each claim against that edition of Wikipedia. Returns a credibility score, per-claim sources, and verbatim Wikipedia quotes. Choose Groq or OpenAI as the AI provider.
- **Image Analyzer**: upload an image (PNG/JPEG/WebP) to read EXIF metadata and get an AI description, objects, text, and context — powered by Qwen (Groq), GPT-6 Luna (OpenAI), or Gemini Helium (Google AI).
- **Bring your own API keys**: when the shared free-tier quota runs out, paste your own Groq, Google AI, or OpenAI keys — they stay in your browser and are only sent with your requests.
- Interface in English and Indonesian; fact-checking against Wikipedia in 8 languages (Indonesian, English, Arabic, French, Spanish, Chinese, Japanese, Russian).
- **About page**: the story behind CekWiki — the vision models on offer, how bring-your-own API keys work, the creator's background, and how to contribute, collaborate, or sponsor. Released under the GNU Affero General Public License v3.0 (AGPL-3.0).
- VoltAgent-inspired dark UI (near-black canvas, electric-green accent), responsive layout.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Groq SDK (`openai/gpt-oss-120b` for text, `qwen/qwen3.8-27b` for vision)
- OpenAI SDK (`gpt-6-luna` for text and vision)
- Google GenAI SDK (`gemini-helium`)
- `exifr` for EXIF parsing

## Setup

```bash
npm install
cp .env.local.example .env.local
# fill in GROQ_API_KEY (default provider); GEMINI_API_KEY and OPENAI_API_KEY are optional
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Required | Used by |
|---|---|---|
| `GROQ_API_KEY` | yes (default path) | Fact Checker + Qwen image analysis |
| `OPENAI_API_KEY` | optional | OpenAI provider when the user hasn't saved their own key |
| `GEMINI_API_KEY` | optional | Gemini Helium image analysis |

Users can also add their own keys in the UI (collapsed "Use your own API keys" box on both tool pages) — a user-supplied key always takes precedence over the server key.

## Models

- Text fact checking: `openai/gpt-oss-120b` (Groq, default) or `gpt-6-luna` (OpenAI)
- Image analysis (default): `qwen/qwen3.8-27b` (Groq)
- Image analysis (options): `gpt-6-luna` (OpenAI), `gemini-helium` (Google AI)

## API routes

- `POST /api/fact-check` — body `{ text, language, uiLanguage?, provider?, apiKey? }`. Returns corrected text, the matched Wikipedia article, claims (status, justification written in the UI language, verbatim quote, source URL), and a credibility score.
- `POST /api/analyze-image` — body `{ image (base64), mimeType, provider?, apiKey?, uiLanguage? }`. Returns description, objects, text, features, context — written in the UI language (image text stays verbatim).

## Design

See [DESIGN.md](./DESIGN.md) for tokens, typography, spacing, and components.

---

## Bahasa Indonesia

**[English](#cekwiki)** | Bahasa Indonesia

Aplikasi Next.js yang memverifikasi fakta dengan AI + Wikipedia dan menganalisis gambar dengan AI multimodal.

## Tangkapan layar

### Beranda

![Halaman beranda](./screenshots/home.png)

### Pemeriksa Fakta

![Halaman pemeriksa fakta](./screenshots/fact-checker.png)

### Analis Gambar

![Halaman analis gambar](./screenshots/image-analyzer.png)

### Tentang

![Halaman tentang](./screenshots/about.png)

## Fitur

- **Pemeriksa Fakta**: tempel teks, pilih salah satu dari 8 bahasa Wikipedia, dan verifikasi setiap klaim terhadap edisi bahasa tersebut. Mengembalikan skor kredibilitas, sumber per klaim, dan kutipan verbatim dari Wikipedia. Pilih Groq atau OpenAI sebagai penyedia AI.
- **Analis Gambar**: unggah gambar (PNG/JPEG/WebP) untuk membaca metadata EXIF dan mendapatkan deskripsi AI, objek, teks, dan konteks — ditenagai oleh Qwen (Groq), GPT-6 Luna (OpenAI), atau Gemini Helium (Google AI).
- **Bawa kunci API Anda sendiri**: jika kuota paket gratis bersama habis, tempel kunci Groq, Google AI, atau OpenAI Anda sendiri — kunci tetap di browser dan hanya dikirim bersama permintaan Anda.
- Antarmuka dalam bahasa Inggris dan Indonesia; pemeriksaan fakta terhadap Wikipedia dalam 8 bahasa (Indonesia, Inggris, Arab, Prancis, Spanyol, Tionghoa, Jepang, Rusia).
- **Halaman Tentang**: kisah di balik CekWiki — model visi yang ditawarkan, cara kerja kunci API milik pengguna, latar belakang kreator, serta cara berkontribusi, berkolaborasi, atau mensponsori. Dirilis di bawah lisensi GNU Affero General Public License v3.0 (AGPL-3.0).
- Antarmuka gelap bergaya VoltAgent (kanvas hampir hitam, aksen hijau elektrik), tata letak responsif.

## Tumpukan teknologi

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Groq SDK (`openai/gpt-oss-120b` untuk teks, `qwen/qwen3.8-27b` untuk visi)
- OpenAI SDK (`gpt-6-luna` untuk teks dan visi)
- Google GenAI SDK (`gemini-helium`)
- `exifr` untuk pembacaan EXIF

## Pengaturan

```bash
npm install
cp .env.local.example .env.local
# isi GROQ_API_KEY (penyedia default); GEMINI_API_KEY dan OPENAI_API_KEY bersifat opsional
npm run dev
```

Buka http://localhost:3000.

## Variabel lingkungan

| Variabel | Wajib | Digunakan oleh |
|---|---|---|
| `GROQ_API_KEY` | ya (jalur default) | Pemeriksa Fakta + analisis gambar Qwen |
| `OPENAI_API_KEY` | opsional | Penyedia OpenAI jika pengguna belum menyimpan kunci sendiri |
| `GEMINI_API_KEY` | opsional | Analisis gambar Gemini Helium |

Pengguna juga dapat menambahkan kunci mereka sendiri melalui antarmuka (kotak "Gunakan kunci API Anda sendiri" yang terlipat di kedua halaman alat) — kunci milik pengguna selalu didahulukan daripada kunci server.

## Model

- Pemeriksaan fakta teks: `openai/gpt-oss-120b` (Groq, default) atau `gpt-6-luna` (OpenAI)
- Analisis gambar (default): `qwen/qwen3.8-27b` (Groq)
- Analisis gambar (opsi): `gpt-6-luna` (OpenAI), `gemini-helium` (Google AI)

## Rute API

- `POST /api/fact-check` — body `{ text, language, uiLanguage?, provider?, apiKey? }`. Mengembalikan teks terkoreksi, artikel Wikipedia yang cocok, klaim (status, justifikasi ditulis dalam bahasa antarmuka, kutipan verbatim, URL sumber), dan skor kredibilitas.
- `POST /api/analyze-image` — body `{ image (base64), mimeType, provider?, apiKey?, uiLanguage? }`. Mengembalikan deskripsi, objek, teks, fitur, konteks — ditulis dalam bahasa antarmuka (teks pada gambar tetap verbatim).

## Desain

Lihat [DESIGN.md](./DESIGN.md) untuk token, tipografi, spasi, dan komponen.
