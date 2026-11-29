export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface PortfolioProject {
  id: number;
  number: string;
  title: string;
  slug: string;
  tagline: string;
  context: string;
  period: string;
  category: "personal" | "work";
  description: string;
  techStack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  images?: string[];
  featured: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface MockPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  readingTime: string;
  createdAt: string;
  category: string;
  contentHtml: string;
}

export const PROFILE = {
  brand: "tiarlab",
  name: "Muhammad Bahtiar Subrata",
  shortName: "Tiar",
  role: "Fullstack Engineer",
  currentCompany: "Fairatmos",
  location: "Jakarta, Indonesia",
  yearsExp: "4+",
  heroHeadline: "Software untuk kehidupan sehari-hari.",
  heroSubtitle:
    "Berawal dari frontend, berkembang hingga fullstack. Saya membangun aplikasi web, mobile, dan sistem AI yang rapi serta nyata manfaatnya.",
  aboutHeadline: "Berawal dari frontend. Berkembang hingga fullstack.",
  aboutParagraphs: [
    "Saya adalah Fullstack Engineer dengan fondasi frontend yang kuat dan pengalaman lebih dari 4 tahun membangun aplikasi web dan mobile menggunakan React, Next.js, dan TypeScript, serta backend dengan Node.js, Go, dan Python.",
    "Proyek-proyek yang saya kerjakan mencakup produk AI, integrasi data lingkungan, jurnal digital end-to-end, dashboard monitoring real-time, hingga aplikasi aksesibilitas.",
  ],
  education: {
    school: "Politeknik Elektronika Negeri Surabaya (PENS)",
    degree: "D4 – Teknik Elektronika",
    period: "2016 – 2020",
    gpa: "3.52",
  },
  contact: {
    email: "subratabahtiar@gmail.com",
    linkedin: "https://linkedin.com/in/bahtiarsubrata",
    github: "https://github.com/tiarss",
  },
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    number: "01",
    title: "Cermin",
    slug: "cermin",
    tagline: "Ruang untuk menulis dan berefleksi bersama AI.",
    context: "Proyek Pribadi • Live App",
    period: "Jun 2026 – Sekarang",
    category: "personal",
    description:
      "Aplikasi jurnal digital end-to-end dengan Next.js, Go (Gin), dan PostgreSQL. Dilengkapi Google & Apple OAuth, refleksi AI berbasis Gemini API, serta visualisasi emosi yang saya kelola sendiri di server pribadi.",
    techStack: ["Next.js", "TypeScript", "Go (Gin)", "PostgreSQL", "Gemini API", "Docker"],
    liveUrl: "https://cermin.tiarlab.com",
    repoUrl: null,
    featured: true,
  },
  {
    id: 2,
    number: "02",
    title: "EPump v2",
    slug: "epump-v2",
    tagline: "Pompa di lapangan. Pantauan di ponsel.",
    context: "Kolaborasi bersama PLN Merauke",
    period: "Apr – Mei 2026",
    category: "personal",
    description:
      "Frontend web dan aplikasi mobile untuk memantau dan mengontrol pompa air pintar jarak jauh. Mendukung pairing perangkat via QR code, telemetri MQTT real-time, grafik riwayat, dan ekspor laporan Excel.",
    techStack: ["React Native", "Expo", "Next.js", "TypeScript", "MQTT.js", "TanStack Query"],
    liveUrl: null,
    repoUrl: null,
    featured: true,
  },
  {
    id: 3,
    number: "03",
    title: "GIGASE",
    slug: "gigase",
    tagline: "Pendamping rutinitas sikat gigi anak.",
    context: "Kolaborasi Riset Dokter Gigi • App Store",
    period: "Jul – Okt 2025",
    category: "personal",
    description:
      "Aplikasi web dan mobile untuk membangun kebiasaan sikat gigi anak bersama orang tua. Dilengkapi pengingat jadwal, streak harian, kiriman kamera, konten edukasi, serta chat konsultasi AI.",
    techStack: ["React Native", "Expo", "Vue 3", "Go Fiber", "Gemini API"],
    liveUrl: null,
    repoUrl: null,
    featured: true,
  },
  {
    id: 4,
    number: "04",
    title: "Teman Istimewa",
    slug: "teman-istimewa",
    tagline: "Bagaimana jika pemberitahuan bisa dirasakan?",
    context: "CSR Pertamina • Indramayu",
    period: "Apr – Mei 2024",
    category: "personal",
    description:
      "Sistem notifikasi kerja untuk karyawan Teman Tuli di Cafe Teman Istimewa. Sensor ESP32, antarmuka pemesanan web, dan tombol darurat memicu getaran langsung di smartwatch tanpa bergantung pada suara.",
    techStack: ["Vue.js", "React Native", "ESP32", "FastAPI", "PostgreSQL"],
    liveUrl: null,
    repoUrl: null,
    featured: true,
  },
  {
    id: 5,
    number: "05",
    title: "AI Marketing Content Generator",
    slug: "ai-marketing-content-generator",
    tagline: "Perencanaan & pembuatan konten marketing otomatis berbasis OKR.",
    context: "Fairatmos • Internal Platform",
    period: "Jul 2026 – Sekarang",
    category: "work",
    description:
      "Platform internal untuk merencanakan konten bulanan, membuat draft posting LinkedIn serta key visual berbantuan AI, dan mengintegrasikan metrik Google Analytics serta LinkedIn Analytics.",
    techStack: ["React", "Vite", "TypeScript", "Hono", "PostgreSQL", "Docker"],
    liveUrl: null,
    repoUrl: null,
    featured: false,
  },
  {
    id: 6,
    number: "06",
    title: "AI Document Generator (TRD–FEG)",
    slug: "ai-document-generator",
    tagline: "Otomasi penyusunan dokumen teknis terstruktur dengan AI agents.",
    context: "Fairatmos • Internal Platform",
    period: "2026",
    category: "work",
    description:
      "Dashboard generator dokumen di dalam aplikasi Django menggunakan reusable AI skills dan agents, lengkap dengan template berversi, dependency antar bagian, validasi sumber, dan ekspor DOCX.",
    techStack: ["Python", "Django", "AI Agents", "REST API", "DOCX"],
    liveUrl: null,
    repoUrl: null,
    featured: false,
  },
  {
    id: 7,
    number: "07",
    title: "Jula POS",
    slug: "jula-pos",
    tagline: "Aplikasi kasir web & mobile yang ringkas untuk UMKM.",
    context: "Permana Solutions • Google Play",
    period: "2024 – 2025",
    category: "work",
    description:
      "Mengimplementasikan antarmuka web dan aplikasi mobile point-of-sale untuk operasional toko harian, pencatatan transaksi, serta pengelolaan produk hingga terbit di Google Play.",
    techStack: ["Next.js", "React Native", "Expo", "TypeScript", "TanStack Query"],
    liveUrl: null,
    repoUrl: null,
    featured: false,
  },
  {
    id: 8,
    number: "08",
    title: "Pet Clinic Management System",
    slug: "pet-clinic-management-system",
    tagline: "Sistem operasional terpadu untuk klinik hewan.",
    context: "Permana Solutions • Client Project",
    period: "2024 – 2025",
    category: "work",
    description:
      "Memimpin pengembangan frontend sistem manajemen klinik hewan mencakup rekam medis pasien, jadwal rawat inap, pemantauan pendapatan, hingga laporan operasional.",
    techStack: ["Next.js", "TypeScript", "Ant Design", "Tailwind CSS", "Zustand"],
    liveUrl: null,
    repoUrl: null,
    featured: false,
  },
  {
    id: 9,
    number: "09",
    title: "Cekatan & Quick Setup",
    slug: "cekatan-quick-setup",
    tagline: "Mempercepat onboarding merchant & listing produk.",
    context: "SIRCLO • Merchant Platform",
    period: "2022 – 2023",
    category: "work",
    description:
      "Fitur di admin panel untuk menyederhanakan alur unggah produk penjual serta onboarding toko baru, berdampingan dengan pemeliharaan 10+ template storefront kustom.",
    techStack: ["Next.js", "TypeScript", "GraphQL", "Tailwind CSS", "SCSS"],
    liveUrl: null,
    repoUrl: null,
    featured: false,
  },
];

export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featured);

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "fairatmos-fullstack",
    period: "Jul 2026 – Sekarang",
    company: "Fairatmos (PT Udara Untuk Semua)",
    role: "Fullstack Developer",
    summary:
      "Mengembangkan AI marketing content generator, dashboard generator dokumen otomatis dengan AI agents, serta pipeline CI/CD Docker.",
    highlights: [
      "Membangun AI Marketing Content Generator dengan React, Vite, Hono, dan PostgreSQL untuk posting LinkedIn & key visual, termasuk integrasi Google Analytics & LinkedIn Analytics.",
      "Mengembangkan AI Document Generator (TRD–FEG) di Django menggunakan reusable AI skills dan agents dengan template berversi, validasi sumber, dan ekspor DOCX.",
      "Memperbarui workflow deployment GitHub Actions untuk validasi rilis per service serta mengembangkan layanan Python & fitur Karbon FOLU.",
    ],
    stack: ["React", "TypeScript", "Hono", "PostgreSQL", "Python", "Django", "Docker"],
  },
  {
    id: "fairatmos-frontend",
    period: "Nov 2025 – Jun 2026",
    company: "Fairatmos (PT Udara Untuk Semua)",
    role: "Frontend Engineer – Web & Mobile",
    summary:
      "Integrasi data lingkungan, otomasi deck proyek dengan Claude & MCP, serta redesain landing page.",
    highlights: [
      "Mengintegrasikan dataset biodiversitas GBIF, IUCN, dan BPS di AtmosPortal — memangkas waktu pengambilan data dari 1–2 hari menjadi 5–10 menit.",
      "Menyelesaikan isu konversi raster-to-vector di Google Earth Engine, menekan selisih perhitungan luas dari 50–100 ha menjadi 0.1–1 ha.",
      "Berkolaborasi membangun workflow Claude + MCP yang memangkas waktu persiapan deck proyek dari 3–5 hari menjadi 1–2 hari.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "Flask", "Tailwind CSS", "Zustand"],
  },
  {
    id: "permana",
    period: "Feb 2024 – Nov 2025",
    company: "Permana Solutions (PT Medianusa Permana)",
    role: "Frontend Developer – Web & Mobile",
    summary:
      "Pengembangan berbagai produk web dashboard dan aplikasi mobile untuk klien perbankan, klinik, edukasi, dan ritel.",
    highlights: [
      "Memimpin pengembangan frontend sistem manajemen klinik hewan (rekam medis, rawat inap, laporan pendapatan).",
      "Membangun web dashboard dan mobile interface untuk Loan Origination System sektor perbankan.",
      "Mengembangkan Jula (produk POS web & mobile yang rilis di Google Play) serta platform belajar bahasa Inggris.",
    ],
    stack: ["Next.js", "React Native", "Expo", "TypeScript", "TanStack Query", "Tailwind CSS"],
  },
  {
    id: "sirclo",
    period: "Apr 2022 – Okt 2023",
    company: "SIRCLO (PT Linkar Niaga Solusindo)",
    role: "Junior Software Engineer – Front End",
    summary:
      "Memelihara 10+ template webstore kustom dan membangun fitur onboarding merchant.",
    highlights: [
      "Mengembangkan Cekatan dan Quick Setup di admin panel untuk menyederhanakan proses listing produk dan onboarding seller.",
      "Memelihara 10+ template storefront menggunakan design system internal, Next.js, dan GraphQL (Apollo Client).",
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "Tailwind CSS", "SCSS"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & Mobile",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Vue 3",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "GSAP",
    ],
  },
  {
    category: "Backend & Database",
    items: [
      "Node.js",
      "Bun",
      "ElysiaJS",
      "Hono",
      "Go (Gin)",
      "Python",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "Drizzle ORM",
    ],
  },
  {
    category: "AI Development",
    items: [
      "Gemini API",
      "Claude",
      "MCP Integrations",
      "AI Skills & Agents",
    ],
  },
  {
    category: "DevOps & Integrations",
    items: [
      "Docker",
      "GitHub Actions",
      "Nginx",
      "JWT & OAuth",
      "GraphQL",
      "MQTT.js",
    ],
  },
];

export const MOCK_POSTS: MockPost[] = [
  {
    id: 1,
    title: "Membangun Backend Blog Pribadi dengan ElysiaJS, Drizzle, dan CI/CD Docker",
    slug: "backend-blog-elysia-drizzle-docker-cicd",
    excerpt:
      "Catatan lengkap dari nol sampai live di VPS: skema Drizzle, autentikasi HTTP-Only Cookie lintas subdomain, hingga auto-deploy dengan GitHub Actions.",
    readingTime: "6 mnt baca",
    createdAt: "2026-11-28",
    category: "Engineering",
    contentHtml: `
      <p>Membangun web pribadi dari nol selalu jadi ruang eksperimen terbaik. Alih-alih memakai CMS jadi, saya memilih merancang backend sendiri menggunakan <strong>Bun</strong>, <strong>ElysiaJS</strong>, dan <strong>Drizzle ORM</strong> yang dijalankan di dalam Docker.</p>
      <h2>Kenapa HTTP-Only Cookie untuk CMS Rahasia?</h2>
      <p>Karena frontend di Vercel (<code>tiarlab.com</code>) dan backend di VPS (<code>cms-api.tiarlab.com</code>) berada di bawah satu root domain yang sama, HTTP-Only cookie dengan <code>SameSite=Lax</code> bekerja mulus tanpa perlu menyimpan token di <code>localStorage</code>.</p>
      <h2>Auto-Deploy dengan GitHub Actions</h2>
      <p>Setiap kali push ke branch <code>main</code>, GitHub Actions menjalankan pengecekan TypeScript terlebih dahulu sebelum melakukan SSH ke server, membangun ulang container Docker, dan menjalankan migrasi Drizzle secara otomatis.</p>
    `,
  },
  {
    id: 2,
    title: "Dari 2 Hari Menjadi 10 Menit: Mengotomatisasi Integrasi Data Lingkungan",
    slug: "otomatisasi-integrasi-data-lingkungan",
    excerpt:
      "Bagaimana menyatukan dataset GBIF, IUCN, dan BPS berdasarkan area geografis memangkas proses riset manual tim secara drastis.",
    readingTime: "5 mnt baca",
    createdAt: "2026-10-14",
    category: "Case Study",
    contentHtml: `
      <p>Saat bekerja dengan data geospasial dan biodiversitas, proses manual untuk menggabungkan beberapa sumber data sering memakan waktu hingga berhari-hari untuk satu area proyek saja.</p>
      <h2>Menghubungkan Sumber Data Secara Terstruktur</h2>
      <p>Dengan membangun pipeline integrasi langsung terhadap poligon area proyek, data dari GBIF, IUCN, dan BPS dapat ditarik dan divalidasi secara otomatis dalam hitungan menit.</p>
    `,
  },
  {
    id: 3,
    title: "Merancang Cermin: Eksperimen AI sebagai Pendamping Refleksi Harian",
    slug: "merancang-cermin-ai-pendamping-refleksi",
    excerpt:
      "Pelajaran desain dan teknis saat membangun aplikasi jurnal pribadi end-to-end dengan Next.js, Go Gin, dan Gemini API.",
    readingTime: "4 mnt baca",
    createdAt: "2026-08-22",
    category: "Product",
    contentHtml: `
      <p>Banyak aplikasi catatan hanya berhenti sebagai tempat menyimpan teks. Lewat <strong>Cermin</strong>, saya ingin mengeksplorasi bagaimana AI bisa membantu pengguna melihat benang merah pikiran dan emosi mereka dari waktu ke waktu.</p>
      <h2>Kesederhanaan di Atas Segalanya</h2>
      <p>Fokus utamanya adalah ruang tulis yang tenang, tanpa distraksi, dengan umpan balik reflektif yang tetap terasa hangat dan personal.</p>
    `,
  },
];
