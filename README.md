# SignBridge 🤟

**Platform Pembelajaran Inklusif Berbasis AI untuk Siswa Tunarungu**

SignBridge adalah platform EdTech yang membantu siswa tunarungu di SLB (Sekolah Luar Biasa) Indonesia belajar lebih efektif melalui subtitle adaptif, dukungan bahasa isyarat visual, rangkuman AI, dan kuis interaktif.

## ✨ Fitur Utama

- **Subtitle Adaptif** – Subtitle otomatis dengan kontrol ukuran, kecepatan, dan mode sederhana
- **Panel Bahasa Isyarat** – Kartu kosakata visual di samping video pelajaran
- **Rangkuman AI** – Ringkasan otomatis dan poin kunci setiap pelajaran
- **Kuis Interaktif** – Soal pilihan ganda per pelajaran dengan tracking nilai
- **Dashboard Siswa** – Progress tracker, streak belajar, dan pencapaian
- **Dashboard Guru** – Upload pelajaran, manajemen siswa, analitik
- **Panel Admin** – Manajemen pengguna dan konten platform
- **Responsif** – Mobile-friendly, keyboard accessible

## 🛠 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Charts | Recharts |
| Icons | Lucide React |

## 📁 Struktur Folder

```
signbridge/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Landing page
│   ├── about/              # Halaman tentang
│   ├── faq/                # FAQ
│   ├── contact/            # Kontak
│   ├── sign-in/            # Login
│   ├── sign-up/            # Registrasi
│   ├── forgot-password/    # Reset password
│   ├── student/            # Dashboard siswa
│   │   ├── dashboard/
│   │   ├── lessons/
│   │   ├── lessons/[id]/
│   │   ├── quiz/
│   │   ├── progress/
│   │   └── settings/
│   ├── teacher/            # Dashboard guru
│   │   ├── dashboard/
│   │   ├── upload/
│   │   ├── lessons/
│   │   ├── students/
│   │   ├── analytics/
│   │   └── settings/
│   └── admin/              # Panel admin
│       ├── dashboard/
│       ├── users/
│       └── lessons/
├── components/             # Reusable components
│   ├── ui/                 # Base UI (button, card, input...)
│   ├── layout/             # Sidebar, Navbar, Footer
│   ├── dashboard/          # StatsCard, LessonCard, Charts
│   ├── lesson/             # LessonPageClient
│   ├── quiz/               # QuizClient
│   └── auth/               # SignInForm, SignUpForm
├── lib/
│   ├── utils.ts            # Utility functions
│   ├── demo-data.ts        # Demo seed data
│   └── supabase/           # Client & server Supabase helpers
├── types/
│   └── index.ts            # TypeScript types
└── supabase/
    ├── schema.sql          # Database schema
    └── seed.sql            # Demo seed data
```

## 🚀 Cara Menjalankan

### 1. Clone repository

```bash
git clone https://github.com/srlnapr/signbridge-.git
cd signbridge-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Setup Supabase (opsional untuk demo)

1. Buat project di [supabase.com](https://supabase.com)
2. Buka SQL Editor di dashboard Supabase
3. Jalankan `supabase/schema.sql`
4. Jalankan `supabase/seed.sql`

> **Catatan:** Aplikasi ini dapat dijalankan tanpa Supabase menggunakan data demo bawaan.

### 5. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## 👥 Akun Demo

Gunakan akun berikut untuk mengeksplorasi platform (password: bebas):

| Peran | Email |
|-------|-------|
| Siswa | andi@signbridge.id |
| Siswa | bela@signbridge.id |
| Guru | sari@signbridge.id |
| Guru | budi@signbridge.id |
| Admin | admin@signbridge.id |

## 📄 Halaman Tersedia

### Publik
- `/` – Landing page
- `/about` – Tentang SignBridge
- `/faq` – Pertanyaan umum
- `/contact` – Kontak

### Auth
- `/sign-in` – Masuk
- `/sign-up` – Daftar
- `/forgot-password` – Reset password

### Siswa (demo: andi@signbridge.id)
- `/student/dashboard` – Dashboard utama
- `/student/lessons` – Daftar pelajaran
- `/student/lessons/[id]` – Detail pelajaran + subtitle + isyarat + kuis
- `/student/quiz` – Kuis interaktif
- `/student/progress` – Progres & pencapaian
- `/student/settings` – Pengaturan aksesibilitas

### Guru (demo: sari@signbridge.id)
- `/teacher/dashboard` – Dashboard guru
- `/teacher/upload` – Upload pelajaran baru
- `/teacher/lessons` – Manajemen pelajaran
- `/teacher/students` – Data siswa
- `/teacher/analytics` – Analitik performa
- `/teacher/settings` – Pengaturan profil

### Admin (demo: admin@signbridge.id)
- `/admin/dashboard` – Statistik platform
- `/admin/users` – Kelola pengguna
- `/admin/lessons` – Kelola pelajaran

## 🏆 Tentang Proyek

SignBridge dibuat untuk hackathon/kompetisi inovasi pendidikan inklusif sebagai MVP demo-ready yang menampilkan:
- Pendekatan teknologi AI untuk pendidikan khusus
- UI/UX modern dan aksesibel
- Arsitektur modular yang siap dikembangkan

---

Made with ❤️ for inclusive education in Indonesia
