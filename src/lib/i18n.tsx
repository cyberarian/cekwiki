"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "id";

const en = {
  nav: {
    home: "Home",
    factChecker: "Fact Checker",
    imageAnalyzer: "Image Analyzer",
    about: "About",
    disclaimer: "Disclaimer",
    language: "Language",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    primary: "Primary navigation",
  },
  home: {
    badge: "CEKWIKI",
    titleA: "Verify facts with AI",
    titleB: "and analyze images",
    titleC: " with multimodal AI.",
    desc: "CekWiki takes your text, pulls out each claim, and checks it against a Wikipedia article. AI writes the explanation and score. Upload any image for EXIF metadata and an AI description.",
    openFactChecker: "Open Fact Checker →",
    openImageAnalyzer: "Open Image Analyzer",
    tools: "TOOLS",
    textFactChecker: "Text Fact Checker",
    textFactCheckerDesc: "Extract claims from text and verify them against Wikipedia in 8 languages.",
    imageAnalyzer: "Image Analyzer",
    imageAnalyzerDesc: "Extract EXIF metadata and get AI-powered descriptions of any image.",
    open: "Open →",
    howItWorks: "How it works",
    step1: "Choose a Wikipedia language.",
    step2: "Paste text to verify.",
    step3: "AI extracts claims and verifies them against Wikipedia.",
    step4: "Review the credibility score.",
  },
  factChecker: {
    tool: "TOOL",
    title: "Fact Checker",
    desc: "Paste text, pick a Wikipedia language, and check each claim against Wikipedia. AI explains the result.",
    wikiLang: "Wikipedia language",
    langs: {
      id: "Indonesian",
      en: "US English",
      ar: "Arabic",
      zh: "Chinese",
      ja: "Japanese",
      es: "Spanish",
      fr: "French",
      ru: "Russian",
    },
    current: "Current: {lang}",
    inputText: "Input text",
    placeholder: "Enter or paste text to fact-check...",
    wordCount: "Word count: {words} / 40,000",
    checkFacts: "Check facts",
    checking: "Checking…",
    provider: "AI provider",
    providers: {
      groq: "Groq",
      openai: "OpenAI",
    },
    results: "Results",
    corrected: "Spelling and grammar in the text were corrected.",
    reference: "Reference:",
    references: "References:",
    claim: "Claim: {claim}",
    wikiSource: "Wikipedia source",
    credibility: "Credibility score: {score}% ({accurate}/{total} accurate)",
    status: {
      accurate: "Accurate",
      inaccurate: "Inaccurate",
      subjective: "Subjective",
      error: "Error",
    },
    noClaims: "No verifiable claims found.",
    emptyResults: "Results will appear here after you check facts.",
    requestFailed: "Request failed",
  },
  imageAnalyzer: {
    tool: "TOOL",
    title: "Image Analyzer",
    desc: "Upload an image for EXIF metadata and an AI description.",
    uploadImage: "Upload an image",
    chooseFile: "Choose file",
    previewAlt: "Uploaded image preview",
    aiModel: "AI model",
    providers: {
      groq: "Qwen 3.8 27B (Groq)",
      openai: "GPT-6 Luna (OpenAI)",
      gemini: "Gemini Helium (Google AI)",
    },
    analyzeImage: "Analyze image",
    analyzing: "Analyzing…",
    preview: "Preview",
    metadata: "Metadata",
    name: "Name",
    type: "Type",
    size: "Size",
    exifTags: "EXIF tags ({count})",
    noExif: "No EXIF data found.",
    analysis: "Analysis",
    description: "Description",
    objects: "Objects identified",
    textInImage: "Text in image",
    notableFeatures: "Notable features",
    context: "Context",
    requestFailed: "Request failed",
  },
  about: {
    badge: "ABOUT",
    title: "About CekWiki 🎯",
    intro1:
      "CekWiki is an open-source AI-powered tool for fact-checking against Wikipedia sources and analyzing images using multimodal AI. It supports eight languages: Indonesian, English, Arabic, French, Spanish, Chinese, Japanese, and Russian.",
    originA: "Originally developed as ",
    originLink: "FactChecker_ID",
    originB:
      ", a Streamlit project launched two years ago, CekWiki has evolved into a more flexible platform for accessible information verification.",
    imageAnalysis: "AI-Powered Image Analysis",
    imageAnalysisDesc:
      "CekWiki offers multiple vision models, allowing users to choose the technology that best suits their needs:",
    qwen: "Qwen 3.8 27B (Groq)",
    qwenDesc: "Efficient image processing.",
    openai: "GPT-6 Luna (OpenAI)",
    openaiDesc: "Fast, cost-efficient image analysis.",
    gemini: "Google Gemini Helium",
    geminiDesc: "Multimodal visual and contextual reasoning.",
    imageAnalysisEnd:
      "Model availability may vary as providers update their services.",
    ownKeys: "Bring Your Own API Keys",
    ownKeysDesc:
      "CekWiki uses shared free-tier quotas from Groq. Users can provide their own API keys when quotas run out or when they prefer a specific provider.",
    ownKeysEnd:
      "API keys are stored locally in the browser and transmitted to the server only with the corresponding requests. Users can also select their preferred AI provider for each tool.",
    creator: "About the Creator",
    creator1:
      "I'm Adnuri Mohamidi, a library science graduate with a background in education, law, media and automotive services. My interests lie at the intersection of information retrieval, data, and artificial intelligence.",
    creator2:
      "CekWiki grew from my interest in applying AI to information verification. Built with the assistance of coding agents, this project reflects my belief that technology and information literacy can work together to encourage more informed public discourse.",
    contribute: "Contribute, Collaborate & Sponsor",
    licenseA: "CekWiki is an independent open-source project released under the ",
    licenseLink: "GNU Affero General Public License v3.0 (AGPL-3.0)",
    licenseB: ".",
    contribute2:
      "Contributions, suggestions, and collaborations are welcome. News organizations, media outlets, foundations, institutions, and individuals are also invited to support the project's sustainability through sponsorship or funding.",
    contribute3:
      "Your support helps cover infrastructure, API usage, development, and ongoing maintenance, keeping CekWiki accessible and useful to the public.",
    contribute4:
      "Whether you contribute code, share expertise, establish an institutional partnership, or provide financial support, you're helping sustain an independent initiative for information verification.",
    contact: "Contact:",
    email: "cyberariani@gmail.com",
  },
  disclaimer: {
    badge: "DISCLAIMER",
    title: "Disclaimer 📝",
    challenges: "Challenges and Problematic Aspects",
    challengesDesc: "While Wikipedia is a valuable resource for fact-checking, it is not without its challenges and problematic aspects. Here are a few key considerations:",
    editWars: "Edit Wars and Vandalism:",
    editWarsDesc: "Wikipedia articles can be subject to edit wars and vandalism, which may temporarily distort the information presented. Fact-checkers must be aware of these potential issues and verify information from multiple reliable sources.",
    incomplete: "Incomplete or Missing Information:",
    incompleteDesc: "Wikipedia articles may not always have complete or up-to-date information on certain topics. Fact-checkers should use Wikipedia as one of many sources and cross-reference information to ensure accuracy.",
    biased: "Biased or Unbalanced Content:",
    biasedDesc: "Some Wikipedia articles may contain biased or unbalanced content, reflecting the perspectives of the editors. Fact-checkers should approach Wikipedia content critically and consider multiple viewpoints when assessing information.",
    reliability: "Reliability of Sources:",
    reliabilityDesc: "While Wikipedia strives to cite reliable sources, the reliability of these sources can vary. Fact-checkers should evaluate the credibility of the sources cited in Wikipedia articles and seek additional verification when necessary.",
    languageChallenges: "Language-Specific Challenges:",
    languageChallengesDesc: "CekWiki is designed to support multiple languages, including Indonesian and English, with Wikipedia serving as the primary source for fact-checking. However, a significant disparity exists between the number of articles available in each language. As of December 22, 2026, Wikipedia Indonesia has approximately 808,312 articles, while Wikipedia English has 7,281,681 articles.",
    languageChallengesEnd: "This disparity can lead to challenges in finding comprehensive information on certain topics, particularly for Indonesian-language fact-checking, where the limited number of articles may hinder the accuracy and reliability of fact-checking results.",
    understanding: "By understanding these challenges and problematic aspects, users of CekWiki can make more informed decisions when using Wikipedia as part of their fact-checking process.",
    hope: "We hope CekWiki proves to be a valuable resource in your quest for verified information. Happy fact-checking!",
  },
  footer: {
    tagline: "Verify facts with AI + Wikipedia. Analyze images with multimodal AI.",
    copyright: "© CekWiki. Independent open-source project.",
  },
  errors: {
    server: "Something went wrong. Please try again.",
    textRequired: "Text is required.",
    wordLimit: "Text exceeds the 40,000-word limit.",
    imageRequired: "Choose an image first.",
    rateLimited: "The AI provider's rate limit has been reached. Add your own API key below to continue.",
    invalidKey: "That API key looks invalid. Check it and try again.",
    keyMissing: "No API key available for this provider. Add your own key below.",
  },
  apiKey: {
    title: "Use your own API keys",
    desc: "If the shared free-tier quota runs out, add your own keys. They stay in this browser and are only sent to this app's server with your requests.",
    groq: "Groq API key",
    gemini: "Google AI API key",
    openai: "OpenAI API key",
    placeholder: "Paste key…",
    save: "Save",
    remove: "Remove",
    saved: "Saved",
  },
};

const id: typeof en = {
  nav: {
    home: "Beranda",
    factChecker: "Pemeriksa Fakta",
    imageAnalyzer: "Analis Gambar",
    about: "Tentang",
    disclaimer: "Penafian",
    language: "Bahasa",
    menu: "Menu",
    close: "Tutup",
    skip: "Lewati ke konten",
    primary: "Navigasi utama",
  },
  home: {
    badge: "CEKWIKI",
    titleA: "Verifikasi fakta dengan AI",
    titleB: "dan analisis gambar",
    titleC: " dengan AI multimodal.",
    desc: "CekWiki mengambil teks Anda, mengekstrak setiap klaim, dan memeriksanya terhadap artikel Wikipedia. AI menulis penjelasan dan skor. Unggah gambar apa pun untuk metadata EXIF dan deskripsi AI.",
    openFactChecker: "Buka Pemeriksa Fakta →",
    openImageAnalyzer: "Buka Analis Gambar",
    tools: "ALAT",
    textFactChecker: "Pemeriksa Fakta Teks",
    textFactCheckerDesc: "Ekstrak klaim dari teks dan verifikasi terhadap Wikipedia dalam 8 bahasa.",
    imageAnalyzer: "Analis Gambar",
    imageAnalyzerDesc: "Ekstrak metadata EXIF dan dapatkan deskripsi bertenaga AI untuk gambar apa pun.",
    open: "Buka →",
    howItWorks: "Cara kerja",
    step1: "Pilih bahasa Wikipedia.",
    step2: "Tempel teks untuk diverifikasi.",
    step3: "AI mengekstrak klaim dan memverifikasinya terhadap Wikipedia.",
    step4: "Tinjau skor kredibilitas.",
  },
  factChecker: {
    tool: "ALAT",
    title: "Pemeriksa Fakta",
    desc: "Tempel teks, pilih bahasa Wikipedia, dan periksa setiap klaim terhadap Wikipedia. AI menjelaskan hasilnya.",
    wikiLang: "Bahasa Wikipedia",
    langs: {
      id: "Bahasa Indonesia",
      en: "Bahasa Inggris",
      ar: "Bahasa Arab",
      zh: "Bahasa Tionghoa",
      ja: "Bahasa Jepang",
      es: "Bahasa Spanyol",
      fr: "Bahasa Prancis",
      ru: "Bahasa Rusia",
    },
    current: "Saat ini: {lang}",
    inputText: "Teks masukan",
    placeholder: "Masukkan atau tempel teks untuk diperiksa faktanya...",
    wordCount: "Jumlah kata: {words} / 40.000",
    checkFacts: "Periksa fakta",
    checking: "Memeriksa…",
    provider: "Penyedia AI",
    providers: {
      groq: "Groq",
      openai: "OpenAI",
    },
    results: "Hasil",
    corrected: "Ejaan dan tata bahasa dalam teks telah dikoreksi.",
    reference: "Referensi:",
    references: "Referensi:",
    claim: "Klaim: {claim}",
    wikiSource: "Sumber Wikipedia",
    credibility: "Skor kredibilitas: {score}% ({accurate}/{total} akurat)",
    status: {
      accurate: "Akurat",
      inaccurate: "Tidak akurat",
      subjective: "Subjektif",
      error: "Galat",
    },
    noClaims: "Tidak ada klaim yang dapat diverifikasi.",
    emptyResults: "Hasil akan muncul di sini setelah Anda memeriksa fakta.",
    requestFailed: "Permintaan gagal",
  },
  imageAnalyzer: {
    tool: "ALAT",
    title: "Analis Gambar",
    desc: "Unggah gambar untuk metadata EXIF dan deskripsi AI.",
    uploadImage: "Unggah gambar",
    chooseFile: "Pilih berkas",
    previewAlt: "Pratinjau gambar yang diunggah",
    aiModel: "Model AI",
    providers: {
      groq: "Qwen 3.8 27B (Groq)",
      openai: "GPT-6 Luna (OpenAI)",
      gemini: "Gemini Helium (Google AI)",
    },
    analyzeImage: "Analisis gambar",
    analyzing: "Menganalisis…",
    preview: "Pratinjau",
    metadata: "Metadata",
    name: "Nama",
    type: "Tipe",
    size: "Ukuran",
    exifTags: "Tag EXIF ({count})",
    noExif: "Tidak ada data EXIF ditemukan.",
    analysis: "Analisis",
    description: "Deskripsi",
    objects: "Objek teridentifikasi",
    textInImage: "Teks dalam gambar",
    notableFeatures: "Fitur penting",
    context: "Konteks",
    requestFailed: "Permintaan gagal",
  },
  about: {
    badge: "TENTANG",
    title: "Tentang CekWiki 🎯",
    intro1:
      "CekWiki adalah alat sumber terbuka bertenaga AI untuk memeriksa fakta terhadap sumber Wikipedia serta menganalisis gambar menggunakan AI multimodal. CekWiki mendukung delapan bahasa: Indonesia, Inggris, Arab, Prancis, Spanyol, Cina, Jepang, dan Rusia.",
    originA: "Awalnya dikembangkan sebagai ",
    originLink: "FactChecker_ID",
    originB:
      ", proyek Streamlit yang diluncurkan dua tahun lalu, CekWiki kini berkembang menjadi platform yang lebih fleksibel untuk verifikasi informasi yang mudah diakses.",
    imageAnalysis: "Analisis Gambar Berbasis AI",
    imageAnalysisDesc:
      "CekWiki menawarkan beberapa model visi, sehingga pengguna dapat memilih teknologi yang paling sesuai dengan kebutuhan mereka:",
    qwen: "Qwen 3.8 27B (Groq)",
    qwenDesc: "Pemrosesan gambar yang efisien.",
    openai: "GPT-6 Luna (OpenAI)",
    openaiDesc: "Analisis gambar yang cepat dan hemat biaya.",
    gemini: "Google Gemini Helium",
    geminiDesc: "Penalaran visual dan kontekstual multimodal.",
    imageAnalysisEnd:
      "Ketersediaan model dapat berubah seiring pembaruan layanan oleh para penyedia.",
    ownKeys: "Bawa Kunci API Anda Sendiri",
    ownKeysDesc:
      "CekWiki menggunakan kuota paket gratis bersama dari Groq. Pengguna dapat menyediakan kunci API mereka sendiri saat kuota habis atau saat lebih menyukai penyedia tertentu.",
    ownKeysEnd:
      "Kunci API disimpan secara lokal di browser dan dikirim ke server hanya bersama permintaan yang bersangkutan. Pengguna juga dapat memilih penyedia AI pilihan mereka untuk setiap alat.",
    creator: "Tentang Kreator",
    creator1:
      "Saya Adnuri Mohamidi, lulusan ilmu perpustakaan dengan latar belakang di bidang pendidikan, hukum, media, serta layanan otomotif. Minat saya terletak pada persimpangan informasi, data, dan kecerdasan buatan.",
    creator2:
      "CekWiki lahir dari minat saya dalam menerapkan AI untuk verifikasi informasi. Dibangun dengan bantuan agen pemrograman, proyek ini mencerminkan keyakinan saya bahwa teknologi dan literasi informasi dapat bekerja sama untuk mendorong wacana publik yang lebih terinformasi.",
    contribute: "Berkontribusi, Berkolaborasi & Mendukung",
    licenseA:
      "CekWiki adalah proyek independen sumber terbuka yang dirilis di bawah ",
    licenseLink: "GNU Affero General Public License v3.0 (AGPL-3.0)",
    licenseB: ".",
    contribute2:
      "Kontribusi, saran, dan kolaborasi sangat diharapkan. Organisasi berita, media, yayasan, institusi, dan individu juga diundang untuk mendukung keberlanjutan proyek ini melalui sponsor atau pendanaan.",
    contribute3:
      "Dukungan Anda membantu menanggung infrastruktur, penggunaan API, pengembangan, serta pemeliharaan berkelanjutan, sehingga CekWiki tetap dapat diakses dan bermanfaat bagi publik.",
    contribute4:
      "Baik Anda berkontribusi kode, berbagi keahlian, menjalin kemitraan institusional, maupun memberikan dukungan finansial, Anda turut menopang inisiatif independen untuk verifikasi informasi.",
    contact: "Kontak:",
    email: "cyberariani@gmail.com",
  },
  disclaimer: {
    badge: "PENAFIAN",
    title: "Penafian 📝",
    challenges: "Tantangan dan Aspek Bermasalah",
    challengesDesc: "Meskipun Wikipedia adalah sumber daya yang berharga untuk pemeriksaan fakta, Wikipedia tidak lepas dari tantangan dan aspek bermasalah. Berikut beberapa pertimbangan utama:",
    editWars: "Perang Penyuntingan dan Vandalisme:",
    editWarsDesc: "Artikel Wikipedia dapat menjadi sasaran perang penyuntingan dan vandalisme, yang dapat sementara mendistorsi informasi yang disajikan. Pemeriksa fakta harus menyadari potensi masalah ini dan memverifikasi informasi dari beberapa sumber yang andal.",
    incomplete: "Informasi Tidak Lengkap atau Hilang:",
    incompleteDesc: "Artikel Wikipedia mungkin tidak selalu memiliki informasi lengkap atau mutakhir pada topik tertentu. Pemeriksa fakta harus menggunakan Wikipedia sebagai salah satu dari banyak sumber dan membandingkan silang informasi untuk memastikan akurasi.",
    biased: "Konten Bias atau Tidak Seimbang:",
    biasedDesc: "Beberapa artikel Wikipedia mungkin mengandung konten bias atau tidak seimbang, mencerminkan perspektif para penyunting. Pemeriksa fakta harus mendekati konten Wikipedia secara kritis dan mempertimbangkan berbagai sudut pandang saat menilai informasi.",
    reliability: "Keandalan Sumber:",
    reliabilityDesc: "Meskipun Wikipedia berupaya mengutip sumber yang andal, keandalan sumber-sumber tersebut dapat bervariasi. Pemeriksa fakta harus mengevaluasi kredibilitas sumber yang dikutip dalam artikel Wikipedia dan mencari verifikasi tambahan bila perlu.",
    languageChallenges: "Tantangan Khusus Bahasa:",
    languageChallengesDesc: "CekWiki dirancang untuk mendukung banyak bahasa, termasuk Indonesia dan Inggris, dengan Wikipedia sebagai sumber utama pemeriksaan fakta. Namun, terdapat kesenjangan signifikan antara jumlah artikel yang tersedia di setiap bahasa. Per 22 Desember 2026, Wikipedia Indonesia memiliki sekitar 808.312 artikel, sedangkan Wikipedia Inggris memiliki 7.281.681 artikel.",
    languageChallengesEnd: "Kesenjangan ini dapat menyebabkan tantangan dalam menemukan informasi komprehensif pada topik tertentu, terutama untuk pemeriksaan fakta berbahasa Indonesia, di mana jumlah artikel yang terbatas dapat menghambat akurasi dan keandalan hasil pemeriksaan fakta.",
    understanding: "Dengan memahami tantangan dan aspek bermasalah ini, pengguna CekWiki dapat membuat keputusan yang lebih tepat saat menggunakan Wikipedia sebagai bagian dari proses pemeriksaan fakta mereka.",
    hope: "Kami berharap CekWiki terbukti menjadi sumber daya yang berharga dalam pencarian Anda akan informasi terverifikasi. Selamat memeriksa fakta!",
  },
  footer: {
    tagline: "Verifikasi fakta dengan AI + Wikipedia. Analisis gambar dengan AI multimodal.",
    copyright: "© CekWiki. Proyek open-source independen.",
  },
  errors: {
    server: "Terjadi kesalahan. Silakan coba lagi.",
    textRequired: "Teks wajib diisi.",
    wordLimit: "Teks melebihi batas 40.000 kata.",
    imageRequired: "Pilih gambar terlebih dahulu.",
    rateLimited: "Batas laju penyedia AI telah tercapai. Tambahkan kunci API Anda sendiri di bawah untuk melanjutkan.",
    invalidKey: "Kunci API tampaknya tidak valid. Periksa lalu coba lagi.",
    keyMissing: "Tidak ada kunci API untuk penyedia ini. Tambahkan kunci Anda sendiri di bawah.",
  },
  apiKey: {
    title: "Gunakan kunci API Anda sendiri",
    desc: "Jika kuota paket gratis bersama habis, tambahkan kunci Anda sendiri. Kunci tetap di browser ini dan hanya dikirim ke server aplikasi ini bersama permintaan Anda.",
    groq: "Kunci API Groq",
    gemini: "Kunci API Google AI",
    openai: "Kunci API OpenAI",
    placeholder: "Tempel kunci…",
    save: "Simpan",
    remove: "Hapus",
    saved: "Tersimpan",
  },
};

const translations = { en, id };

type Translations = typeof en;

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("ck_lang");
    if (saved === "en" || saved === "id") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("ck_lang", l);
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}