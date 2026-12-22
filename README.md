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

## Features

- **Fact Checker**: paste text, pick a Wikipedia language (8 options), and verify each claim against Wikipedia. Returns a credibility score.
- **Image Analyzer**: upload an image (PNG/JPEG/WebP) to read EXIF metadata and get an AI description, objects, text, and context.
- VoltAgent-inspired dark UI (near-black canvas, electric-green accent), responsive layout.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Groq SDK (`openai/gpt-oss-120b` for text, `qwen/qwen3.8-27b` for vision)
- Google GenAI SDK (`gemini-helium`)
- `exifr` for EXIF parsing

## Setup

```bash
npm install
cp .env.local.example .env.local
# fill in GROQ_API_KEY and GEMINI_API_KEY in .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Required | Used by |
|---|---|---|
| `GROQ_API_KEY` | yes | Fact Checker + Qwen image analysis |
| `GEMINI_API_KEY` | optional | Gemini Helium image analysis |

## Models

- Text fact checking: `openai/gpt-oss-120b` (Groq)
- Image analysis (default): `qwen/qwen3.8-27b` (Groq)
- Image analysis (option): `gemini-helium` (Gemini)

## API routes

- `POST /api/fact-check` — body `{ text, language }`. Returns corrected text, Wikipedia reference, claims, and credibility score.
- `POST /api/analyze-image` — body `{ image (base64), mimeType, model }`. Returns description, objects, text, features, context.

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

## Fitur

- **Pemeriksa Fakta**: tempel teks, pilih bahasa Wikipedia (8 pilihan), dan verifikasi setiap klaim terhadap Wikipedia. Mengembalikan skor kredibilitas.
- **Analis Gambar**: unggah gambar (PNG/JPEG/WebP) untuk membaca metadata EXIF dan mendapatkan deskripsi AI, objek, teks, dan konteks.
- Antarmuka gelap bergaya VoltAgent (kanvas hampir hitam, aksen hijau elektrik), tata letak responsif.

## Tumpukan teknologi

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Groq SDK (`openai/gpt-oss-120b` untuk teks, `qwen/qwen3.8-27b` untuk visi)
- Google GenAI SDK (`gemini-helium`)
- `exifr` untuk pembacaan EXIF

## Pengaturan

```bash
npm install
cp .env.local.example .env.local
# isi GROQ_API_KEY dan GEMINI_API_KEY di .env.local
npm run dev
```

Buka http://localhost:3000.

## Variabel lingkungan

| Variabel | Wajib | Digunakan oleh |
|---|---|---|
| `GROQ_API_KEY` | ya | Pemeriksa Fakta + analisis gambar Qwen |
| `GEMINI_API_KEY` | opsional | Analisis gambar Gemini Helium |

## Model

- Pemeriksaan fakta teks: `openai/gpt-oss-120b` (Groq)
- Analisis gambar (default): `qwen/qwen3.8-27b` (Groq)
- Analisis gambar (opsi): `gemini-helium` (Gemini)

## Rute API

- `POST /api/fact-check` — body `{ text, language }`. Mengembalikan teks terkoreksi, referensi Wikipedia, klaim, dan skor kredibilitas.
- `POST /api/analyze-image` — body `{ image (base64), mimeType, model }`. Mengembalikan deskripsi, objek, teks, fitur, dan konteks.

## Desain

Lihat [DESIGN.md](./DESIGN.md) untuk token, tipografi, spasi, dan komponen.
