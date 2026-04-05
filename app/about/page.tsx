import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Target, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tentang SignBridge</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              SignBridge lahir dari kepedulian terhadap siswa tunarungu di Indonesia yang membutuhkan 
              akses pendidikan yang lebih inklusif dan berkualitas.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Misi Kami", color: "text-blue-600", bg: "bg-blue-50", desc: "Menyediakan platform pembelajaran digital yang inklusif, mudah diakses, dan efektif bagi siswa tunarungu di seluruh Indonesia." },
              { icon: Heart, title: "Nilai Kami", color: "text-red-500", bg: "bg-red-50", desc: "Kami percaya bahwa setiap anak berhak mendapatkan pendidikan berkualitas, tanpa terkecuali. Inklusivitas adalah inti dari semua yang kami bangun." },
              { icon: Users, title: "Tim Kami", color: "text-green-600", bg: "bg-green-50", desc: "Dibangun oleh tim yang terdiri dari pendidik, teknolog, dan ahli aksesibilitas yang berdedikasi untuk pendidikan inklusif." },
            ].map(({ icon: Icon, title, color, bg, desc }) => (
              <div key={title} className="text-center p-6 rounded-2xl border bg-white hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={color} size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Kisah SignBridge</h2>
            <div className="prose max-w-none text-gray-600 leading-relaxed space-y-4">
              <p>
                SignBridge dimulai dari keprihatinan mendalam terhadap lebih dari 2,5 juta penyandang tunarungu 
                di Indonesia, khususnya siswa-siswa di Sekolah Luar Biasa (SLB) yang seringkali kekurangan 
                akses terhadap materi pembelajaran berkualitas.
              </p>
              <p>
                Dengan memanfaatkan teknologi AI terkini, kami mengembangkan platform yang dapat secara otomatis 
                menghasilkan subtitle adaptif, kartu kosakata bahasa isyarat, dan ringkasan materi yang mudah 
                dipahami oleh siswa tunarungu.
              </p>
              <p>
                SignBridge bukan sekadar aplikasi. Ini adalah jembatan antara siswa tunarungu dengan dunia 
                pengetahuan yang selama ini sulit mereka jangkau.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
