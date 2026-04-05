import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" size={16} />
              </div>
              <span className="font-bold text-white text-lg">SignBridge</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Platform pembelajaran inklusif berbasis AI untuk siswa tunarungu di SLB Indonesia. 
              Membantu siswa belajar melalui subtitle adaptif, dukungan bahasa isyarat, dan kuis interaktif.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Akun</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/sign-up" className="hover:text-white transition-colors">Daftar</Link></li>
              <li><Link href="/sign-in" className="hover:text-white transition-colors">Masuk</Link></li>
              <li><Link href="/student/dashboard" className="hover:text-white transition-colors">Dashboard Siswa</Link></li>
              <li><Link href="/teacher/dashboard" className="hover:text-white transition-colors">Dashboard Guru</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            © 2024 SignBridge. Dibuat dengan ❤️ untuk pendidikan inklusif Indonesia.
          </p>
          <div className="flex gap-4 text-xs">
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
