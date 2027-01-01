// src/data/profile.js
// Semua konten portofolio ada di sini — edit file ini untuk memperbarui isi.

export const profile = {
  name: "Yusuf Danda Purwanto",
  role: "Web & Machine Learning Developer",
  tagline: "Fresh graduate Teknik Informatika UNISSULA dengan pengalaman di Web Development, Machine Learning, dan Data Analytics.",
  summary:
    "Saya Yusuf, fresh graduate S1 Teknik Informatika UNISSULA (IPK 3,62) dengan latar SMK TKJ. Saya membangun aplikasi web, model machine learning end-to-end, serta dashboard analitik — dan senang bekerja lintas domain dari IT support hingga data science.",
  location: "Pati, Jawa Tengah",
  email: "permata.arm@gmail.com",
  linkedin: "https://www.linkedin.com/in/yusuf-danda-purwanto-aa25b224b/",
  github: "https://github.com/yusuf-danda", // ganti jika berbeda
  cv: "/cv.pdf",
  photo: "/foto.jpg",
  sim: ["SIM A", "SIM C"],
};

export const skills = [
  {
    category: "Web Development",
    items: [
      "HTML", "CSS", "JavaScript", "React", "Vite",
      "Tailwind CSS", "Node.js", "Express", "REST API",
      "MySQL / PostgreSQL", "Git & GitHub",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "Python", "pandas", "NumPy", "scikit-learn",
      "TensorFlow / Keras", "LSTM", "analisis sentimen berbasis aspek",
      "preprocessing teks", "TF-IDF", "evaluasi model",
      "Jupyter / Google Colab", "Streamlit",
    ],
  },
  {
    category: "Data & Analitik",
    items: [
      "SQL", "Microsoft Excel", "Power BI", "Looker Studio",
      "data cleaning", "visualisasi data", "pivot table",
      "EDA", "funnel analysis", "input data",
    ],
  },
  {
    category: "IT & Jaringan",
    items: [
      "MikroTik", "Wi-Fi", "instalasi Windows", "perakitan PC",
      "crimping kabel LAN", "IP addressing",
      "troubleshooting hardware/software", "printer",
    ],
  },
  {
    category: "Soft Skill",
    items: [
      "komunikasi", "kepemimpinan", "kerja tim", "problem solving",
    ],
  },
];

export const projects = [
  {
    id: 1,
    tag: "ML",
    title: "Analisis Sentimen Pembangunan & Infrastruktur IKN",
    subtitle: "Skripsi S1 — UNISSULA 2026",
    problem:
      "Memahami persepsi publik terhadap pembangunan Ibu Kota Nusantara (IKN) dari komentar YouTube yang bersifat informal, penuh slang, dan sarkasme.",
    method:
      "Crawling 17.729 komentar dari 10 video YouTube via YouTube Data API v3, difilter menjadi 2.783 komentar relevan infrastruktur, dilabeli manual menjadi 2.057 data biner (Positif/Negatif). Model LSTM unidirectional dengan Embedding Layer trainable (dim 100), SpatialDropout1D, 64 unit LSTM, Dense + Dropout.",
    tools: ["Python", "TensorFlow / Keras", "Streamlit", "pandas", "NumPy", "Google Colab", "YouTube Data API"],
    result:
      "Akurasi 83,01% · Macro F1-score 82,89% · ROC-AUC 89,84%. Sentimen positif dominan (1.103 komentar) namun sentimen negatif juga signifikan (954 komentar), menandakan perdebatan publik yang aktif. Dashboard Streamlit interaktif sebagai output akhir.",
    github: "", // isi jika repo public
    demo: "",   // isi jika ada link demo Streamlit
  },
  {
    id: 2,
    tag: "Data",
    title: "Analisis Penjualan Video Game — Capstone RevoU",
    subtitle: "RevoU Tech Academy · Sep–Des 2024",
    problem:
      "Mengidentifikasi tren penjualan video game global dari dataset historis untuk memberikan rekomendasi strategis kepada stakeholder.",
    method:
      "Eksplorasi dan pembersihan data dengan SQL & Spreadsheet, analisis statistik, funnel analysis, serta pembuatan dashboard visualisasi interaktif.",
    tools: ["SQL", "Google Spreadsheet", "Looker Studio", "Power BI"],
    result:
      "Dashboard interaktif yang menyajikan tren penjualan per genre, platform, dan wilayah, disertai rekomendasi strategis berbasis data untuk pengambilan keputusan.",
    github: "",
    demo: "",
  },
  {
    id: 3,
    tag: "Web",
    title: "Web Portofolio",
    subtitle: "Proyek pribadi · 2026",
    problem:
      "Membangun portofolio profesional yang mudah diperbarui dan dapat menampilkan kompetensi lintas domain kepada recruiter.",
    method:
      "Single-page application dengan React + Vite, desain mobile-first, dark/light mode, filter proyek, dan smooth scroll.",
    tools: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    result: "Situs yang sedang Anda lihat ini.",
    github: "", // isi setelah repo dibuat
    demo: "",   // isi setelah deploy ke Vercel
  },
];

export const experiences = [
  {
    type: "experience",
    title: "Studi Independen Data Analytics & Gen AI",
    org: "RevoU Tech Academy — Program Kampus Merdeka MSIB",
    period: "Sep 2024 – Des 2024",
    points: [
      "Membersihkan, menggabungkan, dan mengolah data menggunakan SQL dan Spreadsheet untuk kebutuhan analisis tingkat lanjut.",
      "Menerapkan teknik statistik, perumusan metrik bisnis, dan funnel analysis.",
      "Membuat visualisasi data dan rekomendasi strategis melalui Capstone Project.",
    ],
  },
  {
    type: "experience",
    title: "Teknisi Komputer — Praktik Kerja Lapangan",
    org: "Alif Komputer, Pati",
    period: "Jul 2021 – Agu 2021",
    points: [
      "Menangani perakitan komputer serta instalasi sistem operasi dan perangkat lunak.",
      "Pemeriksaan dan troubleshooting hardware/software komputer dan laptop.",
      "Instalasi jaringan LAN untuk pelaksanaan ujian sekolah.",
    ],
  },
  {
    type: "education",
    title: "S1 Teknik Informatika",
    org: "Universitas Islam Sultan Agung (UNISSULA), Semarang",
    period: "2022 – 2026",
    points: [
      "IPK 3,62.",
      "Skripsi: Analisis Sentimen Pembangunan & Infrastruktur IKN menggunakan LSTM (akurasi 83,01%).",
      "Aktif dalam program Kampus Merdeka MSIB di RevoU.",
      "Input, verifikasi, dan pembaruan data mahasiswa.",
    ],
  },
  {
    type: "education",
    title: "SMK Teknik Komputer dan Jaringan (TKJ)",
    org: "SMK Tunas Harapan, Pati",
    period: "2019 – 2022",
    points: [
      "Jurusan Teknik Komputer dan Jaringan.",
      "Dasar-dasar jaringan komputer, crimping kabel, konfigurasi jaringan.",
    ],
  },
];

export const organizations = [
  {
    title: "Ketua Umum",
    org: "PASSA",
    period: "2025",
    points: [
      "Memimpin dan mengoordinasikan pengurus dalam menjalankan program kerja organisasi.",
      "Memimpin rapat, mengambil keputusan, serta mengevaluasi pelaksanaan kegiatan.",
    ],
  },
  {
    title: "Wakil Ketua",
    org: "Senat Mahasiswa Fakultas Teknologi Industri, UNISSULA",
    period: "2024 – 2025",
    points: [
      "Mendampingi Ketua dalam mengelola organisasi dan mengawasi jalannya program kerja.",
      "Menjembatani komunikasi antara mahasiswa, organisasi mahasiswa, dan pihak fakultas.",
    ],
  },
];
