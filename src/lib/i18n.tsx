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
    current: "Current: {lang}",
    inputText: "Input text",
    placeholder: "Enter or paste text to fact-check...",
    wordCount: "Word count: {words} / 40,000",
    checkFacts: "Check facts",
    checking: "Checking…",
    results: "Results",
    corrected: "Text has been corrected for typos.",
    reference: "Reference:",
    claim: "Claim: {claim}",
    wikiSource: "Wikipedia source",
    credibility: "Credibility score: {score}% ({accurate}/{total} accurate)",
    noClaims: "No verifiable claims found.",
    emptyResults: "Results will appear here after you check facts.",
    requestFailed: "Request failed",
  },
  imageAnalyzer: {
    tool: "TOOL",
    title: "Image Analyzer",
    desc: "Upload an image for EXIF metadata and an AI description.",
    uploadImage: "Upload an image",
    aiModel: "AI model",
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
    welcome: "Welcome to CekWiki, an open-source tool designed to help users verify information against reliable Wikipedia sources. My goal is to make fact-checking accessible to everyone, supporting multilingual functionality in eight languages, including Indonesian, English, Arabic, French, Spanish, Chinese, Japanese, and Russian.",
    reincarnationA: "CekWiki is the reincarnation of my earlier Streamlit project, FactChecker_ID (",
    reincarnationUrl: "https://factcheckerid.streamlit.app/",
    reincarnationB: "), built two years ago.",
    inspired: "Inspired by the work of",
    inspiredEnd: ", a pioneering platform in this space, I aim to create a tool that is both accurate and accessible. However, I acknowledge that this app is far from perfection and satisfaction, and I'm committed to continually improving and refining it to meet the evolving needs of users.",
    empowered: "Empowered by an open-weight large language model served through Groq®, a state-of-the-art AI inference technology, CekWiki delivers efficient processing and faster results.",
    advancedImage: "Advanced Image Analysis",
    advancedImageDesc: "Explore the power of cutting-edge multimodal AI with our flexible image analysis tool. Users can switch between advanced vision models:",
    qwen: "Qwen 3.8 27B (Groq)",
    qwenDesc: "efficient image processing with quick and accurate visual insights.",
    gemini: "Google Gemini Helium",
    geminiDesc: "advanced multimodal model combining visual and contextual reasoning.",
    advancedImageEnd: "By offering multiple AI models, we empower users to choose the most suitable technology for their specific image analysis needs, ensuring flexibility and precision in visual information processing.",
    aboutMe: "About Me",
    aboutMe1: "I'm Adnuri Mohamidi, a librarian graduate with a strong interest in data and AI technology, and the creator and maintainer of CekWiki. With a background in the media industry as a Reference Librarian, I've developed a passion for using AI to make a positive impact and promoting fact-based discourse.",
    aboutMe2: "As a non-developer with a strong interest in AI, I've built CekWiki using various coding agents through FreeBuff and OpenCode. I believe that by working together, we can make a significant difference in promoting fact-based discourse and reducing the spread of misinformation.",
    aboutMe3: "If you're interested in joining this initiative, I invite you to contribute to the project by submitting a pull request or reaching out to me directly. Your expertise and ideas can help us improve and expand the capabilities of CekWiki, making it an even more effective tool for promoting media literacy and combating misinformation.",
    aboutMe4: "Together, let's work towards a more informed and responsible online community, leveraging the power of Claude Sonnet and our collective expertise to make a positive impact!",
    openToWork: "Open to Work",
    openToWork1: "I'm open to full-time or part-time opportunities, both within and outside of this project. If you're interested in exploring potential collaborations or employment opportunities, please don't hesitate to reach out to me",
    openToWork2: "With a diverse range of experiences across multiple sectors, I've had the privilege of working on projects in law, academia, and the automotive industry. Notably, I've served as a Reference Librarian in the media industry, where I provided research support and information literacy training to journalists and media professionals, honing my skills in information retrieval and dissemination.",
    openToWork3: "As a librarian with a strong interest in data and AI technology, I have had the opportunity to explore and develop skills in various areas. With a solid foundation in online research and information literacy, I am well-versed in leveraging digital tools and resources to uncover insights and drive decision-making. My familiarity with AI concepts, particularly large language models (LLMs), has allowed me to stay up-to-date with the latest advancements in natural language processing and machine learning.",
    maintainer: "Maintainer",
    name: "Name",
    email: "Email",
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
    copyright: "© CekWiki. Independent project.",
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
    current: "Saat ini: {lang}",
    inputText: "Teks masukan",
    placeholder: "Masukkan atau tempel teks untuk diperiksa faktanya...",
    wordCount: "Jumlah kata: {words} / 40.000",
    checkFacts: "Periksa fakta",
    checking: "Memeriksa…",
    results: "Hasil",
    corrected: "Teks telah dikoreksi dari kesalahan ketik.",
    reference: "Referensi:",
    claim: "Klaim: {claim}",
    wikiSource: "Sumber Wikipedia",
    credibility: "Skor kredibilitas: {score}% ({accurate}/{total} akurat)",
    noClaims: "Tidak ada klaim yang dapat diverifikasi.",
    emptyResults: "Hasil akan muncul di sini setelah Anda memeriksa fakta.",
    requestFailed: "Permintaan gagal",
  },
  imageAnalyzer: {
    tool: "ALAT",
    title: "Analis Gambar",
    desc: "Unggah gambar untuk metadata EXIF dan deskripsi AI.",
    uploadImage: "Unggah gambar",
    aiModel: "Model AI",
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
    welcome: "Selamat datang di CekWiki, alat sumber terbuka yang dirancang untuk membantu pengguna memverifikasi informasi terhadap sumber Wikipedia yang andal. Tujuan saya adalah membuat pemeriksaan fakta dapat diakses oleh semua orang, mendukung fungsionalitas multibahasa dalam delapan bahasa, termasuk Indonesia, Inggris, Arab, Prancis, Spanyol, Cina, Jepang, dan Rusia.",
    reincarnationA: "CekWiki adalah reinkarnasi dari proyek Streamlit saya sebelumnya, FactChecker_ID (",
    reincarnationUrl: "https://factcheckerid.streamlit.app/",
    reincarnationB: "), yang dibangun dua tahun lalu.",
    inspired: "Terinspirasi oleh karya",
    inspiredEnd: ", platform perintis di bidang ini, saya bertujuan menciptakan alat yang akurat dan mudah diakses. Namun, saya mengakui aplikasi ini jauh dari kesempurnaan, dan saya berkomitmen untuk terus meningkatkan dan menyempurnakannya agar memenuhi kebutuhan pengguna yang terus berkembang.",
    empowered: "Didukung oleh model bahasa besar sumber terbuka yang disajikan melalui Groq®, teknologi inferensi AI mutakhir, CekWiki memberikan pemrosesan efisien dan hasil yang lebih cepat.",
    advancedImage: "Analisis Gambar Lanjutan",
    advancedImageDesc: "Jelajahi kekuatan AI multimodal mutakhir dengan alat analisis gambar fleksibel kami. Pengguna dapat beralih antara model visi canggih:",
    qwen: "Qwen 3.8 27B (Groq)",
    qwenDesc: "pemrosesan gambar efisien dengan wawasan visual yang cepat dan akurat.",
    gemini: "Google Gemini Helium",
    geminiDesc: "model multimodal canggih yang menggabungkan penalaran visual dan kontekstual.",
    advancedImageEnd: "Dengan menawarkan beberapa model AI, kami memberdayakan pengguna untuk memilih teknologi yang paling sesuai dengan kebutuhan analisis gambar spesifik mereka, memastikan fleksibilitas dan presisi dalam pemrosesan informasi visual.",
    aboutMe: "Tentang Saya",
    aboutMe1: "Saya Adnuri Mohamidi, lulusan perpustakaan dengan minat kuat pada data dan teknologi AI, serta pencipta dan pengelola CekWiki. Dengan latar belakang di industri media sebagai Pustakawan Referensi, saya mengembangkan minat dalam menggunakan AI untuk memberikan dampak positif dan mendorong wacana berbasis fakta.",
    aboutMe2: "Sebagai non-pengembang dengan minat kuat pada AI, saya membangun CekWiki menggunakan berbagai agen kode melalui FreeBuff dan OpenCode. Saya percaya bahwa dengan bekerja sama, kita dapat membuat perbedaan signifikan dalam mendorong wacana berbasis fakta dan mengurangi penyebaran misinformasi.",
    aboutMe3: "Jika Anda tertarik bergabung dalam inisiatif ini, saya mengundang Anda untuk berkontribusi pada proyek dengan mengirimkan pull request atau menghubungi saya langsung. Keahlian dan ide Anda dapat membantu kami meningkatkan dan memperluas kemampuan CekWiki, menjadikannya alat yang lebih efektif untuk mendorong literasi media dan melawan misinformasi.",
    aboutMe4: "Mari bersama-sama bekerja menuju komunitas daring yang lebih terinformasi dan bertanggung jawab, memanfaatkan kekuatan Claude Sonnet dan keahlian kolektif kita untuk memberikan dampak positif!",
    openToWork: "Terbuka untuk Bekerja",
    openToWork1: "Saya terbuka untuk peluang penuh waktu atau paruh waktu, baik dalam maupun di luar proyek ini. Jika Anda tertarik mengeksplorasi kolaborasi atau peluang kerja potensial, jangan ragu menghubungi saya",
    openToWork2: "Dengan beragam pengalaman di berbagai sektor, saya berkesempatan bekerja pada proyek di bidang hukum, akademik, dan industri otomotif. Khususnya, saya pernah menjadi Pustakawan Referensi di industri media, memberikan dukungan penelitian dan pelatihan literasi informasi kepada jurnalis dan profesional media, mengasah keterampilan dalam pengambilan dan penyebaran informasi.",
    openToWork3: "Sebagai pustakawan dengan minat kuat pada data dan teknologi AI, saya berkesempatan mengeksplorasi dan mengembangkan keterampilan di berbagai bidang. Dengan dasar yang kuat dalam penelitian daring dan literasi informasi, saya terbiasa memanfaatkan alat dan sumber daya digital untuk mengungkap wawasan dan mendorong pengambilan keputusan. Familiaritas saya dengan konsep AI, khususnya model bahasa besar (LLM), memungkinkan saya tetap mutakhir dengan perkembangan terbaru dalam pemrosesan bahasa alami dan pembelajaran mesin.",
    maintainer: "Pengelola",
    name: "Nama",
    email: "Email",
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
    copyright: "© CekWiki. Proyek independen.",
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