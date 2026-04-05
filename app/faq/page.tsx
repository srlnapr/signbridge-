import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle } from "lucide-react";

const faqs = [
  { q: "Apakah SignBridge gratis?", a: "Ya, SignBridge gratis untuk sekolah SLB yang mendaftar. Kami berkomitmen mendukung pendidikan inklusif di Indonesia tanpa biaya." },
  { q: "Perangkat apa yang didukung?", a: "SignBridge berjalan di browser modern (Chrome, Firefox, Safari, Edge) pada komputer, tablet, dan smartphone. Tidak perlu instalasi aplikasi." },
  { q: "Bagaimana cara guru mengunggah materi?", a: "Guru mendaftar sebagai guru, masuk ke dashboard, klik 'Upload Pelajaran', isi formulir, dan unggah video. Sistem kami otomatis memproses subtitle, ringkasan AI, dan kartu kosakata isyarat." },
  { q: "Apakah bahasa isyarat yang digunakan SIBI atau BISINDO?", a: "SignBridge saat ini menggunakan pendekatan berbasis SIBI (Sistem Isyarat Bahasa Indonesia) yang umum digunakan di sekolah formal, namun kami berencana mendukung keduanya." },
  { q: "Berapa banyak siswa yang bisa menggunakan satu akun guru?", a: "Tidak ada batasan jumlah siswa per akun guru. Semua siswa yang terdaftar di platform dapat mengakses pelajaran yang dipublikasikan oleh guru." },
  { q: "Apakah ada fitur offline?", a: "Saat ini SignBridge memerlukan koneksi internet. Fitur unduh catatan pelajaran tersedia untuk belajar offline." },
  { q: "Bagaimana keamanan data siswa?", a: "Kami menggunakan enkripsi end-to-end dan mematuhi regulasi perlindungan data. Data siswa tidak pernah dibagikan ke pihak ketiga." },
  { q: "Bisakah orang tua memantau progres siswa?", a: "Orang tua dapat meminta laporan progres siswa melalui fitur ekspor yang tersedia di dashboard. Fitur akun orang tua sedang dalam pengembangan." },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Pertanyaan yang Sering Diajukan</h1>
            <p className="text-lg text-gray-600">Temukan jawaban atas pertanyaan umum tentang SignBridge.</p>
          </div>
        </section>

        <section className="py-12 max-w-3xl mx-auto px-4">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border bg-white p-6 hover:shadow-sm transition-shadow">
                <div className="flex gap-3">
                  <CheckCircle size={18} className="text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
