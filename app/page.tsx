import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  Captions,
  HandMetal,
  Brain,
  BarChart2,
  ChevronRight,
  Star,
  CheckCircle,
  BookOpen,
  Award,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Captions,
    title: "Subtitle Adaptif Real-time",
    description:
      "Subtitle otomatis yang dapat disesuaikan ukuran, kecepatan, dan kontrasnya sesuai kebutuhan siswa.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: HandMetal,
    title: "Dukungan Bahasa Isyarat",
    description:
      "Panel visual bahasa isyarat di samping video, dilengkapi kartu kosakata bergambar isyarat.",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: Brain,
    title: "Rangkuman AI",
    description:
      "AI menghasilkan ringkasan pelajaran, poin-poin kunci, dan penjelasan sederhana untuk setiap materi.",
    color: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: BarChart2,
    title: "Kuis & Pelacakan Progres",
    description:
      "Kuis interaktif setiap pelajaran dan dasbor progres lengkap untuk memantau perkembangan belajar.",
    color: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];

const steps = [
  { step: "01", title: "Daftar Akun", desc: "Buat akun sebagai siswa atau guru dalam beberapa menit." },
  { step: "02", title: "Akses Pelajaran", desc: "Guru upload materi video, siswa belajar dengan subtitle adaptif dan dukungan isyarat." },
  { step: "03", title: "Kerjakan Kuis", desc: "Selesaikan kuis interaktif di akhir setiap pelajaran untuk mengukur pemahaman." },
  { step: "04", title: "Pantau Progres", desc: "Lihat perkembangan belajar melalui grafik dan laporan yang mudah dipahami." },
];

const testimonials = [
  {
    name: "Ibu Sari Dewi",
    role: "Guru SLB Negeri 1 Jakarta",
    content:
      "SignBridge sangat membantu saya dalam menyajikan materi yang lebih mudah dipahami oleh siswa tunarungu. Fitur bahasa isyaratnya luar biasa!",
    rating: 5,
  },
  {
    name: "Andi Pratama",
    role: "Siswa Kelas 5 SLB",
    content:
      "Saya suka belajar pakai SignBridge! Subtitlenya bisa saya atur sendiri dan ada gambar isyaratnya, jadi lebih mudah ngerti pelajaran.",
    rating: 5,
  },
  {
    name: "Pak Budi Santoso",
    role: "Kepala Sekolah SLB",
    content:
      "Platform ini benar-benar inovatif. Melihat semangat belajar siswa meningkat sejak menggunakan SignBridge adalah kebanggaan tersendiri.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "Apakah SignBridge gratis?",
    a: "SignBridge tersedia gratis untuk sekolah SLB yang mendaftar. Kami berkomitmen mendukung pendidikan inklusif di Indonesia.",
  },
  {
    q: "Apakah butuh perangkat khusus?",
    a: "Tidak. SignBridge bisa diakses dari browser apa saja di komputer, tablet, atau smartphone. Tidak perlu instalasi.",
  },
  {
    q: "Bagaimana guru bisa upload materi?",
    a: "Guru cukup mendaftar, masuk ke dashboard guru, lalu upload video pelajaran. Sistem kami otomatis membuat subtitle dan kartu isyarat.",
  },
  {
    q: "Apakah tersedia untuk semua jenjang SLB?",
    a: "Ya, SignBridge mendukung semua jenjang dari SD hingga SMA Luar Biasa, dengan konten yang dapat disesuaikan per kelas.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-indigo-50/30 to-white pt-20 pb-32">
        <div className="absolute inset-0 bg-grid-gray-100/50 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-8">
            <Zap size={14} />
            Platform Pembelajaran Inklusif #1 untuk SLB Indonesia
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 text-balance">
            Bridging Learning Accessibility
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              for Deaf Students
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            SignBridge membantu siswa tunarungu di SLB belajar lebih efektif melalui{" "}
            <span className="font-semibold text-blue-600">subtitle adaptif AI</span>,{" "}
            <span className="font-semibold text-purple-600">dukungan bahasa isyarat</span>, dan{" "}
            <span className="font-semibold text-indigo-600">kuis interaktif</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="xl" variant="gradient" asChild>
              <Link href="/sign-up">
                Mulai Sekarang Gratis
                <ChevronRight size={18} />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/student/dashboard">
                Jelajahi Demo
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: "500+", label: "Siswa Aktif" },
              { value: "50+", label: "Guru Terdaftar" },
              { value: "200+", label: "Pelajaran" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero UI mockup */}
        <div className="max-w-4xl mx-auto mt-16 px-4">
          <div className="rounded-2xl border border-gray-200 shadow-2xl overflow-hidden bg-white">
            <div className="bg-gray-50 border-b px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-4 text-xs text-gray-400 font-mono">signbridge.id/student/lessons/001</span>
            </div>
            <div className="grid grid-cols-3 gap-0">
              {/* Video area */}
              <div className="col-span-2 bg-gray-900 aspect-video flex flex-col items-center justify-center relative">
                <div className="text-center text-white">
                  <BookOpen size={40} className="mx-auto mb-2 opacity-40" />
                  <p className="text-xs opacity-40">Video Pelajaran</p>
                </div>
                {/* Subtitle overlay */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
                  &quot;Penjumlahan adalah menggabungkan dua bilangan...&quot;
                </div>
              </div>
              {/* Sign panel */}
              <div className="border-l bg-gradient-to-b from-blue-50 to-purple-50 p-4 flex flex-col gap-3">
                <p className="text-xs font-semibold text-gray-600">Panel Isyarat</p>
                {["Halo", "Belajar", "Matematika"].map((word) => (
                  <div key={word} className="rounded-xl bg-white border shadow-sm p-2 text-center">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 mx-auto mb-1 flex items-center justify-center">
                      <HandMetal size={14} className="text-blue-600" />
                    </div>
                    <p className="text-xs font-medium text-gray-700">{word}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Fitur Unggulan SignBridge
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dirancang khusus untuk kebutuhan siswa tunarungu dengan pendekatan berbasis teknologi AI terkini.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border bg-white p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-4`}>
                    <Icon className={feature.iconColor} size={22} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Cara Kerja SignBridge
            </h2>
            <p className="text-gray-600 text-lg">Mulai belajar dalam 4 langkah mudah</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-indigo-100 z-0 -translate-y-1/2" />
                )}
                <div className="relative text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Kata Mereka Tentang SignBridge
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">&quot;{t.content}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border bg-white p-6">
                <div className="flex gap-3">
                  <CheckCircle size={20} className="text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
            <Award size={14} />
            Gratis untuk Sekolah SLB
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Mulai Perjalanan Belajar Inklusif Hari Ini
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Bergabung dengan ratusan guru dan siswa SLB yang sudah merasakan manfaat SignBridge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" className="bg-white text-blue-700 hover:bg-blue-50" asChild>
              <Link href="/sign-up">
                Daftar Sekarang <ChevronRight size={18} />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/teacher/dashboard">Demo Guru</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
