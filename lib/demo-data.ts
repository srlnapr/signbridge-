import { Lesson, Profile, Quiz, QuizResult, LessonProgress, Subtitle, VocabularyTerm } from "@/types";

export const DEMO_PROFILES: Profile[] = [
  {
    id: "admin-001",
    full_name: "Admin SignBridge",
    email: "admin@signbridge.id",
    role: "admin",
    school_name: "SLB Pusat",
    avatar_url: null,
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "teacher-001",
    full_name: "Ibu Sari Dewi",
    email: "sari@signbridge.id",
    role: "teacher",
    school_name: "SLB Negeri 1 Jakarta",
    avatar_url: null,
    created_at: "2024-01-05T00:00:00Z",
  },
  {
    id: "teacher-002",
    full_name: "Pak Budi Santoso",
    email: "budi@signbridge.id",
    role: "teacher",
    school_name: "SLB Negeri 2 Bandung",
    avatar_url: null,
    created_at: "2024-01-06T00:00:00Z",
  },
  {
    id: "student-001",
    full_name: "Andi Pratama",
    email: "andi@signbridge.id",
    role: "student",
    school_name: "SLB Negeri 1 Jakarta",
    avatar_url: null,
    created_at: "2024-02-01T00:00:00Z",
  },
  {
    id: "student-002",
    full_name: "Bela Nuraini",
    email: "bela@signbridge.id",
    role: "student",
    school_name: "SLB Negeri 1 Jakarta",
    avatar_url: null,
    created_at: "2024-02-02T00:00:00Z",
  },
  {
    id: "student-003",
    full_name: "Citra Lestari",
    email: "citra@signbridge.id",
    role: "student",
    school_name: "SLB Negeri 2 Bandung",
    avatar_url: null,
    created_at: "2024-02-03T00:00:00Z",
  },
  {
    id: "student-004",
    full_name: "Dian Permana",
    email: "dian@signbridge.id",
    role: "student",
    school_name: "SLB Negeri 2 Bandung",
    avatar_url: null,
    created_at: "2024-02-04T00:00:00Z",
  },
];

export const DEMO_LESSONS: Lesson[] = [
  {
    id: "lesson-001",
    teacher_id: "teacher-001",
    title: "Operasi Penjumlahan dan Pengurangan",
    description: "Belajar operasi dasar matematika: penjumlahan dan pengurangan bilangan bulat dengan cara yang menyenangkan.",
    subject: "Matematika",
    class_level: "Kelas 4",
    thumbnail_url: null,
    video_url: null,
    transcript: "Halo teman-teman! Hari ini kita akan belajar tentang penjumlahan dan pengurangan...",
    ai_summary: "Pelajaran ini membahas operasi dasar matematika yaitu penjumlahan dan pengurangan. Siswa akan memahami konsep bilangan bulat positif dan negatif serta cara menghitung dengan benar.",
    created_at: "2024-03-01T08:00:00Z",
  },
  {
    id: "lesson-002",
    teacher_id: "teacher-001",
    title: "Mengenal Kosakata Bahasa Indonesia",
    description: "Pembelajaran kosakata Bahasa Indonesia sehari-hari untuk membantu komunikasi.",
    subject: "Bahasa Indonesia",
    class_level: "Kelas 3",
    thumbnail_url: null,
    video_url: null,
    transcript: "Selamat belajar! Kita akan mengenal berbagai kosakata Bahasa Indonesia...",
    ai_summary: "Pelajaran kosakata Bahasa Indonesia yang mencakup kata benda, kata kerja, dan kata sifat yang sering digunakan dalam kehidupan sehari-hari.",
    created_at: "2024-03-05T09:00:00Z",
  },
  {
    id: "lesson-003",
    teacher_id: "teacher-002",
    title: "Sistem Tata Surya",
    description: "Mengenal planet-planet dalam tata surya kita dan karakteristik masing-masing.",
    subject: "IPA",
    class_level: "Kelas 5",
    thumbnail_url: null,
    video_url: null,
    transcript: "Alam semesta sangat luas. Mari kita pelajari tata surya kita...",
    ai_summary: "Pelajaran tentang tata surya yang membahas 8 planet, matahari sebagai pusat, dan karakteristik unik setiap planet dalam sistem tata surya kita.",
    created_at: "2024-03-08T10:00:00Z",
  },
  {
    id: "lesson-004",
    teacher_id: "teacher-002",
    title: "Keragaman Budaya Indonesia",
    description: "Mengenal keberagaman suku, budaya, dan tradisi di seluruh Indonesia.",
    subject: "IPS",
    class_level: "Kelas 4",
    thumbnail_url: null,
    video_url: null,
    transcript: "Indonesia adalah negara yang kaya akan budaya...",
    ai_summary: "Pelajaran IPS tentang keragaman budaya Indonesia yang mencakup suku bangsa, bahasa daerah, pakaian adat, dan tradisi dari berbagai daerah.",
    created_at: "2024-03-10T11:00:00Z",
  },
  {
    id: "lesson-005",
    teacher_id: "teacher-001",
    title: "Perkalian dan Pembagian",
    description: "Lanjutan dari operasi matematika, membahas perkalian dan pembagian.",
    subject: "Matematika",
    class_level: "Kelas 5",
    thumbnail_url: null,
    video_url: null,
    transcript: "Kita sudah belajar penjumlahan dan pengurangan. Sekarang mari kita belajar perkalian...",
    ai_summary: "Pelajaran matematika lanjutan yang membahas konsep perkalian sebagai penjumlahan berulang dan pembagian sebagai kebalikan dari perkalian.",
    created_at: "2024-03-12T08:30:00Z",
  },
  {
    id: "lesson-006",
    teacher_id: "teacher-002",
    title: "Ekosistem dan Lingkungan Hidup",
    description: "Memahami ekosistem, rantai makanan, dan pentingnya menjaga lingkungan.",
    subject: "IPA",
    class_level: "Kelas 6",
    thumbnail_url: null,
    video_url: null,
    transcript: "Ekosistem adalah komunitas makhluk hidup yang berinteraksi...",
    ai_summary: "Pelajaran IPA tentang ekosistem yang mencakup komponen biotik dan abiotik, rantai makanan, jaring-jaring makanan, dan pentingnya menjaga keseimbangan ekosistem.",
    created_at: "2024-03-15T09:30:00Z",
  },
];

export const DEMO_SUBTITLES: Subtitle[] = [
  { id: "sub-001", lesson_id: "lesson-001", start_time: 0, end_time: 5, text: "Halo teman-teman, selamat datang di pelajaran matematika!", simplified_text: "Halo! Kita belajar matematika." },
  { id: "sub-002", lesson_id: "lesson-001", start_time: 5, end_time: 12, text: "Hari ini kita akan belajar tentang penjumlahan dan pengurangan bilangan.", simplified_text: "Kita belajar tambah dan kurang." },
  { id: "sub-003", lesson_id: "lesson-001", start_time: 12, end_time: 20, text: "Penjumlahan adalah menggabungkan dua bilangan atau lebih menjadi satu.", simplified_text: "Penjumlahan = gabung angka." },
  { id: "sub-004", lesson_id: "lesson-001", start_time: 20, end_time: 30, text: "Contohnya: 5 ditambah 3 sama dengan 8.", simplified_text: "Contoh: 5 + 3 = 8" },
  { id: "sub-005", lesson_id: "lesson-001", start_time: 30, end_time: 40, text: "Pengurangan adalah mencari selisih antara dua bilangan.", simplified_text: "Pengurangan = cari sisa." },
];

export const DEMO_VOCABULARY: VocabularyTerm[] = [
  { id: "vocab-001", lesson_id: "lesson-001", term: "Penjumlahan", meaning: "Operasi matematika untuk menggabungkan bilangan. Contoh: 2 + 3 = 5", sign_media_url: null },
  { id: "vocab-002", lesson_id: "lesson-001", term: "Pengurangan", meaning: "Operasi matematika untuk mencari selisih bilangan. Contoh: 5 - 2 = 3", sign_media_url: null },
  { id: "vocab-003", lesson_id: "lesson-001", term: "Bilangan Bulat", meaning: "Angka yang tidak memiliki pecahan desimal. Contoh: 1, 2, 3, 10, 100", sign_media_url: null },
  { id: "vocab-004", lesson_id: "lesson-001", term: "Hasil", meaning: "Jawaban dari operasi matematika", sign_media_url: null },
  { id: "vocab-005", lesson_id: "lesson-003", term: "Planet", meaning: "Benda langit yang mengorbit matahari. Contoh: Bumi, Mars, Jupiter", sign_media_url: null },
  { id: "vocab-006", lesson_id: "lesson-003", term: "Orbit", meaning: "Lintasan benda langit mengelilingi benda langit lain", sign_media_url: null },
  { id: "vocab-007", lesson_id: "lesson-003", term: "Matahari", meaning: "Bintang di pusat tata surya kita yang memberikan cahaya dan panas", sign_media_url: null },
  { id: "vocab-008", lesson_id: "lesson-004", term: "Suku Bangsa", meaning: "Kelompok masyarakat dengan ciri khas budaya tertentu", sign_media_url: null },
  { id: "vocab-009", lesson_id: "lesson-004", term: "Adat Istiadat", meaning: "Kebiasaan dan tradisi yang diwariskan dari generasi ke generasi", sign_media_url: null },
];

export const DEMO_QUIZZES: Quiz[] = [
  { id: "quiz-001", lesson_id: "lesson-001", question: "Berapa hasil dari 7 + 5?", option_a: "10", option_b: "11", option_c: "12", option_d: "13", correct_answer: "c" },
  { id: "quiz-002", lesson_id: "lesson-001", question: "Berapa hasil dari 15 - 8?", option_a: "5", option_b: "6", option_c: "7", option_d: "8", correct_answer: "c" },
  { id: "quiz-003", lesson_id: "lesson-001", question: "Manakah yang termasuk operasi penjumlahan?", option_a: "5 × 3", option_b: "10 ÷ 2", option_c: "8 - 3", option_d: "4 + 6", correct_answer: "d" },
  { id: "quiz-004", lesson_id: "lesson-003", question: "Planet apakah yang paling dekat dengan Matahari?", option_a: "Venus", option_b: "Merkurius", option_c: "Mars", option_d: "Bumi", correct_answer: "b" },
  { id: "quiz-005", lesson_id: "lesson-003", question: "Planet terbesar dalam tata surya adalah?", option_a: "Saturnus", option_b: "Neptunus", option_c: "Jupiter", option_d: "Uranus", correct_answer: "c" },
  { id: "quiz-006", lesson_id: "lesson-004", question: "Indonesia terdiri dari berapa pulau?", option_a: "Lebih dari 10.000", option_b: "Lebih dari 17.000", option_c: "Lebih dari 5.000", option_d: "Lebih dari 20.000", correct_answer: "b" },
];

export const DEMO_QUIZ_RESULTS: QuizResult[] = [
  { id: "qr-001", student_id: "student-001", lesson_id: "lesson-001", score: 85, submitted_at: "2024-03-10T10:00:00Z" },
  { id: "qr-002", student_id: "student-001", lesson_id: "lesson-003", score: 90, submitted_at: "2024-03-15T14:00:00Z" },
  { id: "qr-003", student_id: "student-002", lesson_id: "lesson-001", score: 70, submitted_at: "2024-03-11T09:00:00Z" },
  { id: "qr-004", student_id: "student-002", lesson_id: "lesson-002", score: 95, submitted_at: "2024-03-12T11:00:00Z" },
  { id: "qr-005", student_id: "student-003", lesson_id: "lesson-003", score: 80, submitted_at: "2024-03-16T13:00:00Z" },
  { id: "qr-006", student_id: "student-004", lesson_id: "lesson-004", score: 75, submitted_at: "2024-03-18T15:00:00Z" },
  { id: "qr-007", student_id: "student-001", lesson_id: "lesson-004", score: 88, submitted_at: "2024-03-20T10:30:00Z" },
];

export const DEMO_PROGRESS: LessonProgress[] = [
  { id: "prog-001", student_id: "student-001", lesson_id: "lesson-001", completed: true, progress_percent: 100, last_opened_at: "2024-03-10T10:00:00Z" },
  { id: "prog-002", student_id: "student-001", lesson_id: "lesson-002", completed: true, progress_percent: 100, last_opened_at: "2024-03-12T09:00:00Z" },
  { id: "prog-003", student_id: "student-001", lesson_id: "lesson-003", completed: true, progress_percent: 100, last_opened_at: "2024-03-15T14:00:00Z" },
  { id: "prog-004", student_id: "student-001", lesson_id: "lesson-004", completed: false, progress_percent: 60, last_opened_at: "2024-03-18T11:00:00Z" },
  { id: "prog-005", student_id: "student-002", lesson_id: "lesson-001", completed: true, progress_percent: 100, last_opened_at: "2024-03-11T09:00:00Z" },
  { id: "prog-006", student_id: "student-002", lesson_id: "lesson-002", completed: true, progress_percent: 100, last_opened_at: "2024-03-12T11:00:00Z" },
  { id: "prog-007", student_id: "student-003", lesson_id: "lesson-003", completed: true, progress_percent: 100, last_opened_at: "2024-03-16T13:00:00Z" },
  { id: "prog-008", student_id: "student-004", lesson_id: "lesson-004", completed: false, progress_percent: 45, last_opened_at: "2024-03-18T15:00:00Z" },
];

export const SUBJECTS = ["Matematika", "Bahasa Indonesia", "IPA", "IPS", "Seni Budaya", "PJOK"];
export const CLASS_LEVELS = ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas 4", "Kelas 5", "Kelas 6", "Kelas 7", "Kelas 8", "Kelas 9"];

export const PROGRESS_CHART_DATA = [
  { month: "Jan", completed: 2, score: 78 },
  { month: "Feb", completed: 4, score: 82 },
  { month: "Mar", completed: 3, score: 79 },
  { month: "Apr", completed: 5, score: 85 },
  { month: "Mei", completed: 4, score: 88 },
  { month: "Jun", completed: 6, score: 91 },
];

export const TEACHER_ANALYTICS_DATA = [
  { month: "Jan", completions: 12, avgScore: 74 },
  { month: "Feb", completions: 18, avgScore: 78 },
  { month: "Mar", completions: 22, avgScore: 81 },
  { month: "Apr", completions: 28, avgScore: 83 },
  { month: "Mei", completions: 25, avgScore: 85 },
  { month: "Jun", completions: 32, avgScore: 87 },
];
